/**
 * @category saltcorn-data
 * @module models/layout
 * @subcategory models
 */
import { getState } from "../db/state.js";
import db from "../db/index.js";
/**
 * @param layout
 * @param visitors
 * @returns
 */
const traverseSync = (layout, visitors) => {
    const go = (segment) => {
        if (!segment)
            return;
        if (typeof visitors === "function")
            visitors(segment);
        else if (visitors[segment.type]) {
            visitors[segment.type](segment);
        }
        if (Array.isArray(segment)) {
            for (const seg of segment)
                go(seg);
            return;
        }
        if (segment.footer) {
            if (typeof segment.footer !== "string")
                go(segment.footer);
        }
        if (segment.titleRight) {
            if (typeof segment.titleRight !== "string")
                go(segment.titleRight);
        }
        if (segment.contents) {
            if (typeof segment.contents !== "string")
                go(segment.contents);
            return;
        }
        if (segment.above) {
            if (typeof visitors !== "function" && "above" in visitors) {
                visitors.above(segment);
            }
            for (const seg of segment.above)
                go(seg);
            return;
        }
        if (segment.besides) {
            if (typeof visitors !== "function" && "besides" in visitors) {
                visitors.besides(segment);
            }
            for (const seg of segment.besides)
                go(seg);
            return;
        }
    };
    go(layout);
};
/**
 * @param layout
 * @param visitors
 * @returns
 */
const traverse = async (layout, visitors) => {
    //todo rewrite this without async/await to optimise?
    const go = async (segment, inLazy) => {
        if (!segment)
            return;
        if (visitors[segment.type]) {
            const vres = visitors[segment.type](segment, inLazy);
            if (vres && vres instanceof Promise)
                await vres;
        }
        if (Array.isArray(segment)) {
            for (const seg of segment)
                await go(seg, inLazy);
            return;
        }
        if (segment.footer) {
            if (typeof segment.footer !== "string")
                await go(segment.footer, inLazy);
        }
        if (segment.titleRight) {
            if (typeof segment.titleRight !== "string")
                await go(segment.titleRight, inLazy);
        }
        if (segment.contents) {
            if (segment.lazyLoadViews && Array.isArray(segment.contents)) {
                const curIx = 0;
                for (let index = 0; index < segment.contents.length; index++) {
                    const seg = segment.contents[index];
                    const makingLazy = !segment.acc_init_opens?.[index] &&
                        (index !== curIx || segment.startClosed);
                    await go(seg, inLazy || makingLazy);
                }
                return;
            }
            if (typeof segment.contents !== "string")
                await go(segment.contents, inLazy);
            return;
        }
        if (segment.above) {
            for (const seg of segment.above)
                await go(seg, inLazy);
            return;
        }
        if (segment.besides) {
            for (const seg of segment.besides)
                await go(seg, inLazy);
            return;
        }
    };
    await go(layout);
};
/**
 * execute a function on each view in the layout
 * @param layout
 * @param f
 * @returns
 */
const eachView = async (layout, f, state) => {
    const go = async (segment, inLazy) => {
        if (!segment)
            return;
        if (segment.type === "view") {
            const vres = f(segment, inLazy);
            if (vres && vres instanceof Promise)
                await vres;
        }
        if (Array.isArray(segment)) {
            for (const seg of segment)
                await go(seg, inLazy);
            return;
        }
        if (segment.footer) {
            if (typeof segment.footer !== "string")
                await go(segment.footer, inLazy);
        }
        if (segment.titleRight) {
            if (typeof segment.titleRight !== "string")
                await go(segment.titleRight, inLazy);
        }
        if (segment.contents) {
            if (segment.tabsStyle === "Tabs" &&
                segment.serverRendered &&
                Array.isArray(segment.contents)) {
                const tabid = segment.tabId || "_tab";
                const curIx = +state[tabid] || 0;
                for (let index = 0; index < segment.contents.length; index++) {
                    const seg = segment.contents[index];
                    const makingLazy = index !== curIx;
                    await go(seg, inLazy || makingLazy);
                }
                return;
            }
            if (segment.lazyLoadViews && Array.isArray(segment.contents)) {
                const curIx = 0;
                for (let index = 0; index < segment.contents.length; index++) {
                    const seg = segment.contents[index];
                    const makingLazy = !segment.acc_init_opens?.[index] &&
                        (index !== curIx || segment.startClosed);
                    await go(seg, inLazy || makingLazy);
                }
                return;
            }
            if (typeof segment.contents !== "string")
                await go(segment.contents, inLazy);
            return;
        }
        if (segment.above) {
            for (const seg of segment.above)
                await go(seg, inLazy);
            return;
        }
        if (segment.besides) {
            for (const seg of segment.besides)
                await go(seg, inLazy);
            return;
        }
    };
    await go(layout);
};
/**
 * execute a function on each page in the layout
 * @param layout
 * @param f
 * @returns
 */
const eachPage = (layout, f) => traverse(layout, { page: f });
/**
 * @param layout
 * @returns
 */
const getViews = async (layout) => {
    const views = [];
    await eachView(layout, (segment) => {
        views.push(segment);
    });
    return views;
};
/**
 * @param layout
 * @returns
 */
const getStringsForI18n = (layout) => {
    const strings = [];
    traverseSync(layout, {
        blank(s) {
            if (typeof s === "string")
                strings.push(s);
            else if (s.text_strings)
                strings.push(...s.text_strings);
            else if (s.contents)
                strings.push(s.contents);
        },
        link({ text }) {
            strings.push(text);
        },
        card({ title }) {
            strings.push(title);
        },
        tabs({ titles }) {
            strings.push(...titles);
        },
        action(seg) {
            if (!seg.isFormula?.action_label)
                strings.push(seg.action_label);
        },
        view_link(seg) {
            if (!seg.isFormula?.label)
                strings.push(seg.view_label);
        },
    });
    return strings;
};
/**
 * @param layout
 * @param locale
 */
const translateLayout = (layout, locale) => {
    const appState = getState();
    const __ = db.is_node && appState
        ? (s) => appState.i18n.__({ phrase: s, locale }) || s
        : (s) => {
            return s;
        };
    traverseSync(layout, {
        blank(s) {
            if (s.text_strings && typeof s.contents === "string")
                for (const str of s.text_strings) {
                    s.contents = s.contents.replaceAll(str, __(str));
                }
            else
                s.contents = __(s.contents);
        },
        link(s) {
            s.text = __(s.text);
        },
        card(s) {
            s.title = __(s.title);
        },
        tabs(s) {
            s.titles = s.titles.map((t) => __(t));
        },
        action(seg) {
            if (!seg.isFormula?.action_label)
                seg.action_label = __(seg.action_label);
        },
        view_link(seg) {
            if (!seg.isFormula?.label)
                seg.view_label = __(seg.view_label);
        },
    });
};
const countFields = (layout) => {
    let count = 0;
    traverseSync(layout, {
        field() {
            count += 1;
        },
    });
    return count;
};
const splitLayoutContainerFields = (layout) => {
    const findAllFieldsContainer = (l) => {
        let inner;
        //all-fields container is last container to have >1 field
        traverseSync(l, {
            blank(s) {
                if (countFields(s) > 1)
                    inner = s;
            },
            container(s) {
                if (countFields(s) > 1)
                    inner = s;
            },
            card(s) {
                if (countFields(s) > 1)
                    inner = s;
            },
            above(s) {
                if (countFields(s) > 1)
                    inner = s;
            },
        });
        return inner;
    };
    const inner = findAllFieldsContainer(layout);
    const outer = (newContents) => {
        const newLayout = structuredClone(layout);
        let replaceIt = (s) => {
            if (s.above)
                s.above = [newContents];
            else
                s.contents = newContents;
        };
        replaceIt(findAllFieldsContainer(newLayout));
        return newLayout;
    };
    return { outer, inner };
};
const findLayoutBranchWith = (layouts, pred) => {
    for (const layout of layouts) {
        let found = false;
        traverseSync(layout, (l) => {
            if (pred(l) && !found)
                found = true;
        });
        if (found)
            return layout;
    }
};
export { eachView, eachPage, getViews, traverse, traverseSync, getStringsForI18n, translateLayout, countFields, splitLayoutContainerFields, findLayoutBranchWith, };
//# sourceMappingURL=layout.js.map