/**
 * Evaluates Saltcorn expressions and `{{ }}` interpolations.
 *
 * Expressions were previously run by building a new vm2 `VM` for every
 * evaluation. A VM costs around half a millisecond to construct - most of it
 * creating a V8 context and proxy-bridging the intrinsics - which a List view
 * pays once per cell (issue #4298).
 *
 * This keeps the VM instead. An expression is compiled once into a function
 * whose parameters are the names in scope, exactly as eval_expression already
 * wrote it:
 *
 *     ((row, name, age) => (expression))
 *
 * and each row is then just a call with arguments. Because the values arrive as
 * arguments, nothing is written to the shared sandbox, so one VM can serve every
 * row without evaluations interfering with each other.
 *
 * Lives on State (`getState().evaluator`) and is discarded whenever the
 * eval_context changes, so the sandbox cannot go stale.
 *
 * @category saltcorn-data
 * @module evaluator
 */
import { GenObj } from "@saltcorn/db-common/types";
export declare class Evaluator {
    /** The stable bindings - the State eval_context - shared by every evaluation. */
    globals: GenObj;
    private vm?;
    /**
     * Compiled expressions, keyed by parameter list and source. Unbounded:
     * expression text comes from view configuration, of which there is a small
     * fixed amount. Note that `{{= ... }}` re-interpolates its own output, so
     * template text can also come from table rows - if that is ever used at scale
     * this needs a cap.
     */
    private cache;
    constructor(globals?: GenObj);
    /** The shared sandbox: the eval_context, with the host blanked out. */
    private getVM;
    /**
     * Compile an expression against a set of names, so later `evaluate` calls
     * with the same names are only a function call.
     */
    compile(expression: string, names?: string[]): Function;
    /**
     * Evaluate `expression` with `context` in scope. Names not in `context` fall
     * through to the sandbox - the eval_context - and are a ReferenceError if
     * absent there too, as before.
     */
    evaluate(expression: string, context?: GenObj): any;
}
//# sourceMappingURL=evaluator.d.ts.map