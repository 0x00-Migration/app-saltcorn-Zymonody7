/**
 * @category saltcorn-data
 * @module models/expression
 * @subcategory models
 */
import { getState } from "../db/state.js";
import vm2Pkg from "vm2";
import Table from "./table.js";
import Field from "./field.js";
import * as nsState from "../db/state.js";
import { runInNewContext, Script } from "vm";
import { parseExpressionAt, parse } from "acorn";
import { replace, traverse } from "estraverse";
import { generate } from "astring";
import moment from "moment";
import { sqlsanitize, } from "@saltcorn/db-common/internal";
import db from "../db/index.js";
import { mergeIntoWhere, isNode, isValidJsIdentifier } from "../utils.js";
const { VM } = vm2Pkg;
function deproxy(value) {
    if (!value || typeof value !== "object")
        return value;
    if (typeof value.then === "function")
        return value.then(deproxy);
    try {
        return JSON.parse(JSON.stringify(value));
    }
    catch {
        return value;
    }
}
function vmRun(code, sandbox) {
    if (isNode()) {
        const result = new VM({
            sandbox,
            eval: db.getTenantSchema() === db.connectObj.default_schema,
            wasm: false,
        }).run(code);
        return postProcessVmResult(result);
    }
    else {
        return runInNewContext(code, sandbox);
    }
}
/**
 * Normalise a result. The interpreter uses this too: it has no proxies to
 * unwrap, but the JSON round-trip is observable - a Date comes back as a string.
 */
function postProcessVmResult(result) {
    if (typeof result === "function")
        return (...args) => deproxy(result(...args));
    return deproxy(result);
}
/**
 * @param {string} s
 * @returns {boolean|void}
 */
function expressionValidator(s, loc) {
    if (!s || s.length == 0)
        return "Missing formula";
    try {
        const f = new Script(`(${s})`); // parentheses to handle record literals
        return true;
    }
    catch (e) {
        return e.message;
    }
}
function identifiersInCodepage(s) {
    const top = parse(s, {
        ecmaVersion: 2020,
        locations: false,
    });
    const fs = top.body
        .filter((n) => n.type === "FunctionDeclaration")
        .map((n) => n.id.name)
        .filter(Boolean);
    return new Set(fs);
}
function expressionChecker(s, prefix, errors) {
    const result = expressionValidator(s);
    if (typeof result === "string")
        errors.push(prefix + result);
}
/**
 * @param {string} expression
 * @throws {Error}
 * @returns {string}
 */
function jsexprToSQL(expression, extraCtx = {}) {
    if (!expression)
        return "";
    try {
        const ast = parseExpressionAt(expression, 0, {
            ecmaVersion: 2020,
            locations: false,
        });
        //console.log(ast);
        const compile = (node) => ({
            BinaryExpression() {
                const cleft = compile(node.left);
                const cright = compile(node.right);
                if (node.operator === "===")
                    node.operator = "==";
                if (node.operator === "!==")
                    node.operator = "!=";
                for (const val of ["null", "true", "false"]) {
                    if (cleft === val && node.operator == "==")
                        return `${cright} is ${val}`;
                    if (cright === val && node.operator == "==")
                        return `${cleft} is ${val}`;
                    if (cleft === val && node.operator == "!=")
                        return `${cright} is not ${val}`;
                    if (cright === val && node.operator == "!=")
                        return `${cleft} is not ${val}`;
                }
                const dblEqToEq = (s) => {
                    if (s == "==")
                        return "=";
                    return s;
                };
                return `(${cleft})${dblEqToEq(node.operator)}(${cright})`;
            },
            UnaryExpression() {
                return {
                    "!"({ argument }) {
                        return `not (${compile(argument)})`;
                    },
                }[node.operator](node);
            },
            LogicalExpression() {
                const cleft = compile(node.left);
                const cright = compile(node.right);
                const translate = { "&&": "and", "||": "or" };
                return `(${cleft})${translate[node.operator] || node.operator}(${cright})`;
            },
            Identifier({ name }) {
                return name;
            },
            Literal({ value }) {
                if (typeof value === "string")
                    return `'${value.replace(/'/g, "''")}'`;
                if (value === null ||
                    typeof value === "number" ||
                    typeof value === "boolean")
                    return `${value}`;
                throw new Error("Unknown literal type");
            },
        }[node.type](node));
        // @ts-ignore
        return compile(ast);
    }
    catch (e) {
        //console.error(e);
        throw new Error(`Expression "${expression}" is too complicated, I do not understand`);
    }
}
const today = (offset) => {
    let default_locale;
    const get_locale = () => {
        if (!default_locale) {
            default_locale = getState().getConfig("default_locale", "en");
        }
        return default_locale;
    };
    let d = new Date();
    if (typeof offset === "number")
        d.setDate(d.getDate() + offset);
    else if (offset && "startOf" in offset) {
        d = moment().locale(get_locale()).startOf(offset.startOf).toDate();
    }
    else if (offset && "endOf" in offset) {
        d = moment().locale(get_locale()).endOf(offset.endOf).toDate();
    }
    return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
};
function partiallyEvaluate(ast, extraCtx = {}, fields = []) {
    const keys = new Set(Object.keys(extraCtx));
    const field_names = new Set(fields.map((f) => f.name));
    replace(ast, {
        // @ts-ignore
        leave: function (node) {
            //console.log(node);
            if (node.type === "Identifier" &&
                keys.has(node.name) &&
                !field_names.has(node.name) &&
                extraCtx[node.name] !== `$${node.name}`) {
                const valExpression = JSON.stringify(extraCtx[node.name]);
                const valAst = parseExpressionAt(valExpression, 0, {
                    ecmaVersion: 2020,
                    locations: false,
                });
                return valAst;
            }
        },
    });
    replace(ast, {
        // @ts-ignore
        leave: function (node) {
            //console.log(node);
            if (node.type === "BinaryExpression" &&
                node.left.type === "Literal" &&
                node.right.type === "Literal") {
                switch (node.operator) {
                    case "+":
                        // @ts-ignore
                        node.left.value = node.left.value + node.right.value;
                        return node.left;
                    case "-":
                        // @ts-ignore
                        node.left.value = node.left.value - node.right.value;
                        return node.left;
                }
            }
            if (node.type === "MemberExpression" &&
                node.object.type === "ObjectExpression" &&
                node.property.type === "Identifier") {
                const theProperty = node.object.properties.find(
                // @ts-ignore
                (p) => p.key.value === node.property.name);
                // @ts-ignore
                if (theProperty && theProperty.value)
                    return theProperty.value;
            }
            if (node.type === "CallExpression" &&
                // @ts-ignore
                node.callee.name === "today") {
                if (node.arguments.length === 0) {
                    return parseExpressionAt(`'${today()}'`, 0, { ecmaVersion: 2020 });
                }
                const arg = node.arguments[0];
                if (arg.type === "Literal") {
                    // @ts-ignore
                    return parseExpressionAt(`'${today(arg.value)}'`, 0, {
                        ecmaVersion: 2020,
                    });
                }
                else if (arg.type === "UnaryExpression" &&
                    arg.operator === "-" &&
                    arg.argument.type === "Literal") {
                    // @ts-ignore
                    return parseExpressionAt(`'${today(-arg.argument.value)}'`, 0, {
                        ecmaVersion: 2020,
                    });
                }
                else if (arg.type === "ObjectExpression") {
                    const todayArg = new Function("return " + generate(arg))();
                    return parseExpressionAt(`'${today(todayArg)}'`, 0, {
                        ecmaVersion: 2020,
                    });
                }
            }
        },
    });
}
/**
 * @param {string} expression
 * @throws {Error}
 * @returns {object}
 */
function jsexprToWhere(expression, extraCtx = {}, fields = []) {
    if (!expression)
        return {};
    const now = new Date();
    if (!extraCtx.year)
        extraCtx.year = now.getFullYear();
    if (!extraCtx.month)
        extraCtx.month = now.getMonth() + 1;
    if (!extraCtx.day)
        extraCtx.day = now.getDate();
    try {
        const ast = parseExpressionAt(expression, 0, {
            ecmaVersion: 2020,
            locations: false,
        });
        //console.log("before", ast);
        partiallyEvaluate(ast, extraCtx, fields);
        //console.log("after", JSON.stringify(ast, null, 2));
        function symToWhere(whOrSym) {
            if (typeof whOrSym === "symbol") {
                if (typeof whOrSym.description !== "string")
                    throw new Error("Symbol with no description");
                const field = fields.find((f) => f.name === whOrSym.description);
                if (!field)
                    return { not: { [whOrSym.description]: null } };
                if (field.type_name === "Bool")
                    return { [field.name]: true };
                if (field.type_name === "Integer")
                    return {
                        and: [
                            { not: { [field.name]: null } },
                            { not: { [field.name]: 0 } },
                        ],
                    };
                if (field.type_name === "String")
                    return {
                        and: [
                            { not: { [field.name]: null } },
                            { not: { [field.name]: "" } },
                        ],
                    };
                return { not: { [whOrSym.description]: null } };
            }
            else
                return whOrSym;
        }
        const compile = (node) => ({
            BinaryExpression() {
                const cleft = compile(node.left);
                const cleftName = typeof cleft === "symbol" ? cleft.description : cleft;
                const cright = compile(node.right);
                const crightName = typeof cright === "symbol" ? cright.description : cright;
                const cmp = typeof cright === "function"
                    ? cright(cleft)
                    : typeof cleft === "function"
                        ? cleft(cright)
                        : typeof cleft === "string" ||
                            (typeof cleft === "number" && typeof cright === "number") ||
                            cleft === null
                            ? { eq: [cleft, cright] }
                            : typeof cright === "symbol" && typeof cleft !== "symbol"
                                ? { [crightName]: cleft }
                                : { [cleftName]: cright };
                //console.log({ cleft, cleftName, cright, cmp, tycleft: typeof cleft });
                const operators = {
                    "=="() {
                        return cmp;
                    },
                    "==="() {
                        return cmp;
                    },
                    "!="() {
                        return { not: cmp };
                    },
                    "!=="() {
                        return { not: cmp };
                    },
                    ">"() {
                        return { [cleftName]: { gt: cright } };
                    },
                    "<"() {
                        return { [cleftName]: { lt: cright } };
                    },
                    ">="() {
                        return { [cleftName]: { gt: cright, equal: true } };
                    },
                    "<="() {
                        return { [cleftName]: { lt: cright, equal: true } };
                    },
                };
                return operators[node.operator](node);
            },
            ObjectExpression() {
                const rec = {};
                (node.properties || []).forEach(({ key, value }) => {
                    // @ts-ignore
                    rec[key.value] = value.value;
                });
                return rec;
            },
            NewExpression({ callee }) {
                if (callee.name === "Date")
                    return new Date();
                throw new Error("Unknown new expression");
            },
            ChainExpression() {
                return compile(node.expression);
            },
            MemberExpression() {
                if (node?.object?.type === "MemberExpression") {
                    //double join
                    const cleft = compile(node.object.object);
                    const cleftName = typeof cleft === "symbol" ? cleft.description : cleft;
                    const c2 = compile(node.object.property);
                    const c3 = compile(node.property);
                    const field = fields.find((f) => f.name === cleftName);
                    if (!field) {
                        //console.log({ cleftName, cleft, cright, crightName });
                        throw new Error(`Field not found: ${cleftName}  in fields ${fields.map((f) => f.name)}`);
                    }
                    const throughTable = Table.findOne({ name: field.reftable_name });
                    if (!throughTable)
                        throw new Error(`Table not found: ${field.reftable_name}`);
                    const throughField = throughTable.fields.find((f) => f.name === c2.description);
                    const finalTable = Table.findOne({
                        name: throughField.reftable_name,
                    });
                    if (!finalTable)
                        throw new Error(`Table not found: ${throughField.reftable_name}`);
                    return (val) => ({
                        [cleftName]: {
                            inSelect: {
                                table: db.sqlsanitize(throughTable.name),
                                tenant: db.getTenantSchema(),
                                through: finalTable.name,
                                through_pk: finalTable.pk_name,
                                valField: throughTable.pk_name,
                                field: c2.description,
                                where: { [c3.description]: val },
                            },
                        },
                    });
                }
                const cleft = compile(node.object);
                const cleftName = typeof cleft === "symbol" ? cleft.description : cleft;
                const cright = compile(node.property);
                const crightName = typeof cright === "symbol" ? cright.description : cright;
                if (cleft[crightName])
                    return cleft[crightName];
                const field = fields.find((f) => f.name === cleftName);
                if (!field) {
                    //console.log({ cleftName, cleft, cright, crightName });
                    throw new Error(`Field not found: ${cleftName}`);
                }
                return (val) => ({
                    [cleftName]: {
                        inSelect: {
                            table: db.sqlsanitize(field.reftable_name),
                            tenant: db.getTenantSchema(),
                            field: Table.findOne({ name: field.reftable_name })?.pk_name || "id",
                            where: { [crightName]: val },
                        },
                    },
                });
            },
            UnaryExpression() {
                return {
                    "!"({ argument }) {
                        return { not: symToWhere(compile(argument)) };
                    },
                }[node.operator](node);
            },
            LogicalExpression() {
                const operators = {
                    "&&"({ left, right }) {
                        const l = symToWhere(compile(left));
                        const r = symToWhere(compile(right));
                        const simpleCmp = (o) => o &&
                            typeof o === "object" &&
                            !Array.isArray(o) &&
                            !o.and &&
                            !o.eq;
                        if (simpleCmp(l) &&
                            simpleCmp(r) &&
                            !(l.not && r.not) &&
                            !(l.or && r.or)) {
                            mergeIntoWhere(l, r);
                            return l;
                        }
                        //console.log("merged", l);
                        return { and: [l, r] };
                    },
                    "||"({ left, right }) {
                        return { or: [compile(left), compile(right)] };
                    },
                };
                return operators[node.operator](node);
            },
            Identifier({ name }) {
                if (name[0] === "$") {
                    return extraCtx[name.substring(1)] || null;
                }
                return Symbol(name);
            },
            Literal({ value }) {
                return value;
            },
        }[node.type](node));
        // @ts-ignore
        return symToWhere(compile(ast));
    }
    catch (e) {
        //console.error(e);
        throw new Error(`Expression "${expression}" is too complicated, I do not understand`);
    }
}
function freeVariablesInInterpolation(interpString) {
    let freeVars = new Set();
    ((interpString || "").match(/\{\{([^#].+?)\}\}/g) || []).forEach((s) => {
        const s1 = s.replace("{{", "").replace("}}", "").trim();
        freeVars = new Set([...freeVars, ...freeVariables(s1)]);
    });
    return freeVars;
}
function freeVariables(expression) {
    if (!expression)
        return new Set();
    const ast = parseExpressionAt(expression, 0, {
        ecmaVersion: 2020,
        allowAwaitOutsideFunction: true,
        locations: false,
    });
    return new Set(freeVariablesAST(ast));
}
function freeVariablesAST(ast) {
    const freeVars = [];
    //console.log(JSON.stringify(ast, null, 2));
    //const fvsAtCall: any = {};
    traverse(ast, {
        enter: function (node) {
            if (node.type === "CallExpression") {
                // the rule here is: if the callee of a CallExpression is a member, the
                // last member get removed.
                const calleeFvs = freeVariablesAST(node.callee);
                const argFvs = node.arguments.map(freeVariablesAST).flat();
                if (calleeFvs.length === 1) {
                    const parts = calleeFvs[0].split(".");
                    if (parts.length > 1) {
                        parts.pop();
                        calleeFvs[0] = parts.join(".");
                    }
                }
                freeVars.push(...calleeFvs.filter(Boolean));
                freeVars.push(...argFvs);
                return this.skip();
            }
        },
        leave: function (node) {
            //console.log(node);
            if (node.type === "Identifier") {
                freeVars.push(node.name);
            }
            if (node.type === "MemberExpression") {
                if (node.property.type === "Identifier" &&
                    node.property.name === "length") {
                    freeVars.pop();
                }
                else if (node.object.type === "Identifier" &&
                    node.property.type === "Identifier") {
                    freeVars.pop();
                    freeVars.pop();
                    freeVars.push(`${node.object.name}.${node.property.name}`);
                }
                else if (node.object.type === "MemberExpression" &&
                    node.object.object.type === "Identifier" &&
                    node.object.property.type === "Identifier" &&
                    node.property.type === "Identifier") {
                    //freeVars.pop();
                    freeVars.pop();
                    freeVars.pop();
                    freeVars.push(`${node.object.object.name}.${node.object.property.name}.${node.property.name}`);
                }
                else if (node.object.type === "MemberExpression" &&
                    node.object.object.type === "MemberExpression" &&
                    node.object.object.property.type === "Identifier" &&
                    node.object.object.object.type === "Identifier" &&
                    node.object.property.type === "Identifier" &&
                    node.property.type === "Identifier") {
                    //freeVars.pop();
                    //freeVars.pop();
                    freeVars.pop();
                    freeVars.pop();
                    freeVars.push(`${node.object.object.object.name}.${node.object.object.property.name}.${node.object.property.name}.${node.property.name}`);
                }
            }
        },
    });
    //console.log(expression, freeVars);
    return freeVars;
}
/**
 * Add free variables to aggregations
 * @param freeVars
 * @param joinFields
 * @param fields
 */
const add_free_variables_to_aggregations = (freeVars, aggregations, table) => {
    const cfields = table
        ? Field.findCached({ reftable_name: table.name }).map((f) => f.name)
        : null;
    [...freeVars]
        .filter((v) => v.includes("$"))
        .forEach((v) => {
        const [ctableName, refFieldName, targetFieldName, stat] = v.split("$");
        if (!targetFieldName)
            return;
        if (cfields && !cfields.includes(refFieldName))
            return;
        aggregations[db.sqlsanitize(v)] = {
            table: ctableName,
            ref: refFieldName,
            field: targetFieldName,
            aggregate: stat || "array_agg",
            rename_to: v,
        };
    });
};
/**
 * Add free variables to join fields
 * @param freeVars
 * @param joinFields
 * @param fields
 */
const add_free_variables_to_joinfields = (freeVars, joinFields, fields) => {
    const joinFieldNames = new Set(fields.filter((f) => f.is_fkey).map((f) => f.name));
    [...freeVars]
        .filter((v) => v.includes("."))
        .forEach((v) => {
        const kpath = v.split(".");
        if (joinFieldNames.has(kpath[0]))
            if (kpath.length === 2) {
                const [refNm, targetNm] = kpath;
                joinFields[`${refNm}_${targetNm}`] = {
                    ref: refNm,
                    target: targetNm,
                    rename_object: [refNm, targetNm],
                };
            }
            else if (kpath.length === 3) {
                const [refNm, through, targetNm] = kpath;
                joinFields[`${refNm}_${through}_${targetNm}`] = {
                    ref: refNm,
                    target: targetNm,
                    through,
                    rename_object: [refNm, through, targetNm],
                };
            }
            else if (kpath.length === 4) {
                const [refNm, through1, through2, targetNm] = kpath;
                joinFields[`${refNm}_${through1}_${through2}_${targetNm}`] = {
                    ref: refNm,
                    target: targetNm,
                    through: [through1, through2],
                    rename_object: [refNm, through1, through2, targetNm],
                };
            }
    });
    [...freeVars]
        .filter((v) => v.includes("Ⱶ"))
        .forEach((v) => {
        const kpath = v.split("Ⱶ");
        if (joinFieldNames.has(kpath[0]))
            if (kpath.length === 2) {
                const [refNm, targetNm] = kpath;
                joinFields[v] = {
                    ref: refNm,
                    target: targetNm,
                };
            }
            else if (kpath.length === 3) {
                const [refNm, through, targetNm] = kpath;
                joinFields[v] = {
                    ref: refNm,
                    target: targetNm,
                    through,
                };
            }
            else if (kpath.length === 4) {
                const [refNm, through1, through2, targetNm] = kpath;
                joinFields[v] = {
                    ref: refNm,
                    target: targetNm,
                    through: [through1, through2],
                };
            }
    });
};
function isIdentifierWithName(node) {
    return node && "name" in node && node.name !== undefined;
}
/**
 * @param {string} expression
 * @param {object[]} statefuns
 * @returns {object}
 */
function transform_for_async(expression, statefuns) {
    var isAsync = false;
    const ast = parseExpressionAt(expression, 0, {
        ecmaVersion: 2020,
        allowAwaitOutsideFunction: true,
        locations: false,
    });
    replace(ast, {
        leave: function (node) {
            if (node.type === "CallExpression") {
                if (isIdentifierWithName(node.callee)) {
                    const sf = statefuns[node.callee.name];
                    if (sf && sf.isAsync) {
                        isAsync = true;
                        return { type: "AwaitExpression", argument: node };
                    }
                }
            }
        },
    });
    return { isAsync, expr_string: generate(ast) };
}
/**
 * @param {string} expression
 * @param {object[]} fields
 * @returns {any}
 */
function get_expression_function(expression, fields) {
    const field_names = fields.map((f) => f.name).filter(isValidJsIdentifier);
    const f = vmRun(scoped_expression_code(expression, field_names), getState().eval_context);
    return (row, user) => f(row, user);
}
/**
 * Build the code for a function `(row, user) => value` evaluating an expression
 * with the row fields, `row` and `user` in scope.
 *
 * The scope is a plain object entered with `with` rather than destructured
 * function arguments, so that it is also visible to `eval` in the expression.
 * vm2 does not expose the intrinsic `eval` on its sandbox: every `eval` call
 * in sandboxed code is therefore an indirect eval, which is evaluated in the
 * global scope and cannot see any surrounding lexical scope. We shadow `eval`
 * with a wrapper that evaluates the code as the body of a function which is
 * applied to the same scope object; the wrapper is itself put on the scope so
 * that nested evals keep the scope too.
 *
 * @param {string} expression
 * @param {string[]} field_names - valid identifiers, in scope even if absent from the row
 * @returns {string}
 */
function scoped_expression_code(expression, field_names) {
    const undefined_fields = field_names.map((nm) => `${nm}: undefined`).join();
    return `(function (__realEval) {
  const __mkEval = (__scope) => (__code) =>
    __realEval("(__s)=>{with(__s){return (" + __code + ")}}")(__scope);
  return (row, user) => {
    const __scope = {${undefined_fields}};
    __scope.row = row;
    Object.assign(__scope, row);
    ${field_names.includes("user") ? "" : "__scope.user = user;"}
    __scope.eval = __mkEval(__scope);
    with (__scope) return (${expression});
  };
})(eval)`;
}
/**
 * Evaluate a JavaScript expression in the context of a row.
 * @param {string} expression - The JavaScript expression to evaluate.
 * @param {object} row - The current row data, whose fields are destructured as variables.
 * @param {object} user - The current user object, available as `user` in the expression.
 * @param {string} errorLocation - Optional label included in error messages to identify where the expression was used.
 * @returns {any} - The result of evaluating the expression.
 */
function eval_expression(expression, row, user, errorLocation) {
    try {
        const use_row = row || {};
        const field_names = Object.keys(use_row).filter(isValidJsIdentifier);
        // same bindings as before - `row`, then the row's own fields (so a field
        // called `row` shadows it), then `user` unless the row supplies one
        const context = { row: use_row };
        for (const name of field_names)
            context[name] = use_row[name];
        if (!field_names.includes("user"))
            context.user = user;
        return postProcessVmResult(getState().evaluator.evaluate(expression || "", context));
    }
    catch (e) {
        e.message = `In evaluating the expression ${expression}${errorLocation ? ` in ${errorLocation}` : ""}:\n\n${e.message}`;
        throw e;
    }
}
/**
 * @param {string} expression
 * @param {object[]} fields
 * @returns {any}
 */
async function eval_statements(expression, context, errorLocation) {
    try {
        const evalStr = `(async ()=>{${expression}})()`;
        return await vmRun(evalStr, {
            console,
            Table,
            ...getState().eval_context,
            ...context,
        });
    }
    catch (e) {
        e.message = `In evaluating the statements ${expression.split("\n")}... ${errorLocation ? ` in ${errorLocation}` : ""}:\n\n${e.message}`;
        throw e;
    }
}
/**
 * @param {string} expression
 * @param {object[]} fields
 * @param {object} [extraContext = {}]
 * @returns {any}
 */
function get_async_expression_function(expression, fields, extraContext = {}) {
    const field_names = fields
        .map((f) => (typeof f === "string" ? f : f.name))
        .filter(isValidJsIdentifier);
    const args = field_names.includes("user")
        ? `row, {${field_names.join()}}`
        : `row, {${field_names.join()}}, user`;
    const { expr_string } = transform_for_async(expression, getState().functions);
    const evalStr = `async (${args})=>(${expr_string})`;
    const f = vmRun(evalStr, { ...getState().eval_context, ...extraContext });
    return async (row, user) => await f(row, row, user);
}
/**
 * @param {object[]} rows
 * @param {object[]} fields
 * @returns {object[]}
 */
function apply_calculated_fields(rows, fields, ignore_errors) {
    let hasExprs = false;
    let transform = (x) => x;
    for (const field of fields) {
        if (field.calculated && !field.stored) {
            hasExprs = true;
            let f;
            try {
                if (!field.expression)
                    throw new Error(`The field has no expression`);
                f = get_expression_function(field.expression, fields);
            }
            catch (e) {
                if (!ignore_errors) {
                    e.message = `Error in calculating "${field.name}": ${e.message}`;
                    throw e;
                }
            }
            const oldf = transform;
            transform = (row) => {
                try {
                    const x = f(row);
                    row[field.name] = x;
                }
                catch (e) {
                    if (!ignore_errors) {
                        e.message = `Error in calculating "${field.name}": ${e.message}`;
                        throw e;
                    }
                }
                return oldf(row);
            };
        }
    }
    if (hasExprs) {
        return rows.map(transform);
    }
    else
        return rows;
}
/**
 * @param {*} row
 * @param {*} fields
 * @returns {Promise<any>}
 */
const apply_calculated_fields_stored = async (row, fields, table, user) => {
    const state = nsState.getState();
    let hasExprs = false;
    let transform = (x) => x;
    for (const field of fields) {
        if (field.calculated &&
            field.stored &&
            field.expression == "__aggregation") {
            hasExprs = true;
            // refetch row with agg
            const _agg_val = {
                ...field.attributes,
                where: jsexprToWhere(field.attributes.aggwhere),
                field: field.attributes.agg_field.split("@")[0],
                orderBy: field.attributes.agg_order_by,
            };
            const fldType = field.attributes.agg_field.split("@")[1];
            const coerceToNumber = ["Sum", "Count", "CountUnique", "Avg"].includes(field.attributes.aggregate) ||
                field.attributes.aggregate.startsWith("Percent ") ||
                ((["Max", "Min"].includes(field.attributes.aggregate) ||
                    field.attributes.aggregate.startsWith("Latest ") ||
                    field.attributes.aggregate.startsWith("Earliest ")) &&
                    ["Integer", "Float", "Money"].includes(fldType));
            if (_agg_val.table?.includes?.("->")) {
                const [ttable, dtable] = _agg_val.table.split("->");
                const [through, rest] = _agg_val.agg_relation.split("->");
                _agg_val.table = dtable;
                _agg_val.through = through;
            }
            const pk = table.pk_name;
            const reFetchedRow = await table.getJoinedRow({
                where: { [pk]: row[pk] },
                aggregations: {
                    _agg_val,
                },
            });
            if (!reFetchedRow)
                throw new Error(`Error in calculating "${field.name}": row not found`);
            //transform
            state.log(6, `apply_calculated_fields_stored aggregate field=${field.name} id=${row[pk]} val=${reFetchedRow._agg_val}`);
            const oldf = transform;
            transform = async (row) => {
                row[field.name] =
                    coerceToNumber && typeof reFetchedRow._agg_val === "string"
                        ? +reFetchedRow._agg_val
                        : reFetchedRow._agg_val;
                return await oldf(row);
            };
        }
    }
    let row1 = hasExprs ? await transform(row) : row;
    hasExprs = false;
    for (const field of fields) {
        if (field.calculated &&
            field.stored &&
            field.expression !== "__aggregation") {
            hasExprs = true;
            let f;
            try {
                if (!field.expression)
                    throw new Error(`The fields has no expression`);
                f = get_async_expression_function(field.expression, [
                    ...fields,
                    ...Object.keys(row)
                        .filter((k) => k.includes("Ⱶ"))
                        .map((k) => k),
                ]);
            }
            catch (e) {
                e.message = `Error in calculating "${field.name}": ${e.message}`;
                throw e;
            }
            const oldf = transform;
            transform = async (row) => {
                try {
                    const x = await f(row, user);
                    row[field.name] = x;
                }
                catch (e) {
                    e.message = `Error in calculating "${field.name}": ${e.message}`;
                    throw e;
                }
                return await oldf(row);
            };
        }
    }
    if (hasExprs) {
        return await transform(row1);
    }
    else
        return row1;
};
/**
 * Recalculate calculated columns that are stored in db
 * @param {object} table - table object
 * @returns {Promise<void>}
 */
const recalculate_for_stored = async (table, where) => {
    let rows = [];
    let maxid = null;
    let limit = 20;
    const pk_name = table.pk_name;
    const go = async (rows) => {
        for (const row of rows) {
            try {
                getState().log(6, `recalculate_for_stored on table ${table.name} row ${row[pk_name]}`);
                await table.updateRow({}, row[pk_name], undefined, true);
            }
            catch (e) {
                console.error(e);
            }
        }
    };
    if (where) {
        rows = await table.getRows(where);
        await go(rows);
    }
    else {
        do {
            rows = await table.getRows(maxid !== null ? { [pk_name]: { gt: maxid } } : {}, {
                orderBy: pk_name,
                limit: limit,
            });
            await go(rows);
            if (rows.length > 0)
                maxid = rows[rows.length - 1][pk_name];
        } while (rows.length === limit);
    }
};
//https://stackoverflow.com/a/59094308/19839414
function removeComments(str) {
    return str.replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, "").trim();
}
/**
 * Extract a flat identifier chain from a (possibly optional) member expression.
 * Returns null for computed access or anything that isn't a plain chain.
 * e.g. `user.dept.manager` → { path: ["user","dept","manager"], optional: false }
 *      `row?.owner`        → { path: ["row","owner"],            optional: true  }
 */
function memberChain(node) {
    if (node.type === "Identifier")
        return { path: [node.name], optional: false };
    if (node.type === "ChainExpression") {
        const inner = memberChain(node.expression);
        return inner ? { ...inner, optional: true } : null;
    }
    if (node.type === "MemberExpression" &&
        !node.computed &&
        node.property?.type === "Identifier") {
        const obj = memberChain(node.object);
        if (obj)
            return {
                path: [...obj.path, node.property.name],
                optional: obj.optional || !!node.optional,
            };
    }
    return null;
}
const RLS_OP_MAP = {
    "===": "=",
    "==": "=",
    "!==": "<>",
    "!=": "<>",
    ">": ">",
    "<": "<",
    ">=": ">=",
    "<=": "<=",
    "&&": "AND",
    "||": "OR",
};
/**
 * Translate an ownership formula to a PostgreSQL RLS USING expression by
 * recursively transpiling the acorn AST to SQL. Returns null for any JS
 * construct that has no direct SQL equivalent (function calls, template
 * literals, etc.), which causes the caller to fall back to disabling RLS.
 *
 * Magic variable bindings:
 *   user.X  → (SELECT "X" FROM "users" WHERE "id" = curUserId)
 *   row.X   → "X"  (column reference — RLS evaluates per-row implicitly)
 *   id      → "id"
 *   a.b (FK traversal, needs fields)
 *             → "a" IN (SELECT "id" FROM reftable WHERE "b" = curUserId)
 */
function formulaToRlsUsing(formula, schema, fields) {
    let ast;
    try {
        ast = parseExpressionAt(removeComments(formula).trim(), 0, {
            ecmaVersion: 2020,
        });
    }
    catch {
        return null;
    }
    const curUserId = `(select nullif(current_setting('app.current_user_id', true), '')::integer)`;
    function transpile(node) {
        switch (node.type) {
            case "ChainExpression":
                return transpile(node.expression);
            case "LogicalExpression":
            case "BinaryExpression": {
                const sqlOp = RLS_OP_MAP[node.operator];
                if (!sqlOp)
                    return null;
                // FK traversal requires looking at both sides together — try before
                // falling through to independent side translation.
                if (node.type === "BinaryExpression" && sqlOp === "=" && fields) {
                    const fk = tryFkTraversal(node.left, node.right) ??
                        tryFkTraversal(node.right, node.left);
                    if (fk)
                        return fk;
                }
                const left = transpile(node.left);
                const right = transpile(node.right);
                if (left === null || right === null)
                    return null;
                return `(${left} ${sqlOp} ${right})`;
            }
            case "UnaryExpression":
                if (node.operator === "!") {
                    const arg = transpile(node.argument);
                    return arg !== null ? `NOT (${arg})` : null;
                }
                return null;
            case "Identifier":
                return node.name === "id" ? `"id"` : null;
            case "Literal": {
                if (typeof node.value === "string")
                    return `'${node.value.replace(/'/g, "''")}'`;
                if (typeof node.value === "number" || typeof node.value === "boolean")
                    return String(node.value);
                if (node.value === null)
                    return "null";
                return null;
            }
            case "MemberExpression": {
                const chain = memberChain(node);
                if (!chain)
                    return null;
                if (chain.path[0] === "user" && chain.path.length === 2)
                    return `(SELECT "${sqlsanitize(chain.path[1])}" FROM ${schema}"users" WHERE "id" = ${curUserId})`;
                if (chain.path[0] === "row" && chain.path.length === 2) {
                    const col = chain.path[1];
                    if (fields && !fields.find((f) => f.name === col))
                        return null;
                    return `"${sqlsanitize(col)}"`;
                }
                // fkField.id  →  the FK column value (which stores the referenced PK)
                if (fields && chain.path.length === 2) {
                    const [fkName, refField] = chain.path;
                    if (refField === "id") {
                        const fkField = fields.find((f) => f.name === fkName && f.reftable_name);
                        if (fkField)
                            return `"${sqlsanitize(fkName)}"`;
                    }
                }
                return null;
            }
            default:
                return null;
        }
    }
    // FK traversal: lhs is a.b where a is a FK field on this table and b is a
    // field on the referenced table; rhs must resolve to the current user's id.
    function tryFkTraversal(lhs, rhs) {
        const lchain = memberChain(lhs);
        const rchain = memberChain(rhs);
        if (!lchain || !rchain)
            return null;
        if (lchain.path[0] === "user" || lchain.path[0] === "row")
            return null;
        if (lchain.path.length !== 2)
            return null;
        const [fkName, refField] = lchain.path;
        const fkField = fields.find((f) => f.name === fkName);
        if (!fkField?.reftable_name)
            return null;
        // rhs must be user.id (the current user's primary key)
        if (rchain.path[0] === "user" &&
            rchain.path.length === 2 &&
            rchain.path[1] === "id") {
            const refPk = Table.findOne({ name: fkField.reftable_name })?.pk_name || "id";
            return `"${sqlsanitize(fkName)}" IN (SELECT "${sqlsanitize(refPk)}" FROM ${schema}"${sqlsanitize(fkField.reftable_name)}" WHERE "${sqlsanitize(refField)}" = ${curUserId})`;
        }
        return null;
    }
    return transpile(ast);
}
export { expressionValidator, expressionChecker, apply_calculated_fields, get_async_expression_function, get_expression_function, eval_expression, eval_statements, recalculate_for_stored, transform_for_async, apply_calculated_fields_stored, jsexprToWhere, jsexprToSQL, freeVariables, freeVariablesInInterpolation, add_free_variables_to_joinfields, add_free_variables_to_aggregations, removeComments, today, identifiersInCodepage, formulaToRlsUsing, };
//# sourceMappingURL=expression.js.map