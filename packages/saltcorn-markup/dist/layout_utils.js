/**
 * @category saltcorn-markup
 * @module layout_utils
 */
import tags from "./tags.js";
const { ul, li, ol, a, span, hr, div, text, strong, img, button, nav, script, domReady, footer, i, small, br, form, h2, input, } = tags;
const isNode = typeof window === "undefined";
/**
 * @param {string} item
 * @returns {string}
 */
const labelToId = (item) => text(item.replace(" ", ""));
/**
 * check if a link should be highlighted as active
 * @param link link to check
 * @param currentUrl current URL
 * @returns true if the link is active
 */
const activeChecker = (link, currentUrl) => new RegExp(`^${link}(\\/|\\?|#|$)`).test(currentUrl);
/**
 * @param currentUrl
 * @param item
 * @returns
 */
const active = (currentUrl, item) => (item.link && activeChecker(item.link, currentUrl)) ||
    (item.subitems &&
        item.subitems.some((si) => si.link && activeChecker(si.link, currentUrl)));
/**
 * @param {object[]} [sections]
 * @returns {object[]}
 */
const innerSections = (sections) => {
    const items = [];
    (sections || []).forEach((section) => {
        (section.items || []).forEach((item) => {
            items.push(item);
        });
    });
    return items;
};
const makeTooltip = (text, placement = "top") => ({
    "data-bs-toggle": "tooltip",
    "data-bs-placement": placement,
    title: text,
});
const show_icon = (icon, cls, no_fw) => icon && icon !== "empty"
    ? icon.startsWith("unicode")
        ? i({ class: `${no_fw ? "" : "fa-fw "}fst-normal ${cls || ""}` }, String.fromCharCode(parseInt(icon.substring(8, 12), 16)))
        : i({ class: `${no_fw ? "" : "fa-fw "}${cls || ""} ${icon}` })
    : "";
const show_icon_and_label = (icon, label, cls) => (icon && icon !== "empty"
    ? (icon.startsWith("unicode")
        ? i({ class: [`fst-normal`, cls] }, String.fromCharCode(parseInt(icon.substring(8, 12), 16)))
        : i({ class: [icon, cls] })) + (label === " " || !label ? "" : "&nbsp;")
    : "") + (label === " " && icon ? "" : label);
const navSubItemsIterator = (si) => si?.type === "Separator"
    ? hr({ class: "mx-3 my-1" })
    : si?.subitems
        ? div({
            class: "dropdown-item btn-group dropstart",
            ...(si.tooltip ? makeTooltip(si.tooltip) : {}),
        }, a({
            type: "button",
            class: "dropdown-item dropdown-toggle p-0",
            "data-bs-toggle": "dropdown",
            "aria-expanded": "false",
        }, si.label), ul({ class: "dropdown-menu" }, si?.subitems.map((si1) => li(navSubItemsIterator(si1)))))
        : a({
            class: ["dropdown-item", si.style || "", si.class],
            href: si.link,
            onclick: si.onclick,
            target: si.target_blank ? "_blank" : undefined,
            ...(si.tooltip ? makeTooltip(si.tooltip) : {}),
        }, show_icon(si.icon, "mr-05"), si.label);
/**
 * @param {object} opts
 * @param {string} opts.label
 * @param {object[]} opts.subitems
 * @param {string} [opts.icon]
 * @param {boolean} opts.isUser
 * @returns {li}
 */
const navSubitems = ({ label, subitems, icon, isUser, tooltip, }) => {
    return li({ class: "nav-item dropdown", ...(tooltip ? makeTooltip(tooltip) : {}) }, a({
        class: ["nav-link dropdown-toggle", isUser && "user-nav-section"],
        href: "#",
        id: `dropdown${labelToId(label)}`,
        role: "button",
        "data-bs-toggle": "dropdown",
        "aria-haspopup": "true",
        "aria-expanded": "false",
        "data-bs-auto-close": "outside",
    }, show_icon(icon, "mr-05"), label), div({
        class: ["dropdown-menu", isUser && "dropdown-menu-end"],
        "aria-labelledby": `dropdown${labelToId(label)}`,
    }, subitems?.map(navSubItemsIterator)));
};
/**
 * Bootstrap class controlling the width at which the navbar shows its menu
 * items instead of collapsing them into a hamburger menu. The breakpoint is
 * one of sm, md, lg, xl, xxl, or "always" (never collapse) or "never"
 * (always show the hamburger menu).
 * @param {string} [expand = "md"]
 * @returns {string}
 */
const navbarExpandClass = (expand = "md") => expand === "never"
    ? ""
    : expand === "always"
        ? "navbar-expand"
        : `navbar-expand-${expand}`;
/**
 * Bootstrap class hiding an element unless the navbar is collapsed into the
 * hamburger menu, for the same set of breakpoints as navbarExpandClass
 * @param {string} [expand = "md"]
 * @returns {string}
 */
const collapsedOnlyClass = (expand = "md") => expand === "never" ? "" : expand === "always" ? "d-none" : `d-${expand}-none`;
/**
 * @param {string} currentUrl
 * @param {object[]} sections
 * @param {string} [expand = "md"] breakpoint at which the menu items are shown
 * @returns {div}
 */
const rightNavBar = (currentUrl, sections, expand = "md") => div({ class: "collapse navbar-collapse", id: "navbarResponsive" }, ul({ class: "navbar-nav ms-auto my-2 my-lg-0" }, innerSections(sections).map((s) => s.location === "Mobile Bottom"
    ? ""
    : s.subitems
        ? navSubitems(s)
        : s.link
            ? li({
                class: ["nav-item", active(currentUrl, s) && "active"],
            }, a({
                class: ["nav-link js-scroll-trigger", s.style || ""],
                href: text(s.link),
                onclick: s.onclick ? text(s.onclick) : undefined,
                target: s.target_blank ? "_blank" : undefined,
                ...(s.tooltip ? makeTooltip(s.tooltip) : {}),
            }, show_icon(s.icon, "mr-05"), text(s.label), (s.label === "" || s.label === " ") && s.tooltip
                ? span({ class: collapsedOnlyClass(expand) }, s.tooltip)
                : ""))
            : s.type === "Separator"
                ? div({ class: "border-start", style: "width:1px" })
                : s.type === "Search"
                    ? li(form({
                        action: "/search",
                        class: "menusearch",
                        method: "get",
                    }, div({ class: "input-group search-bar" }, input({
                        type: "search",
                        class: "form-control search-bar ps-2 hasbl",
                        placeholder: s.label,
                        id: "inputq",
                        name: "q",
                        "aria-label": "Search",
                        "aria-describedby": "button-search-submit",
                    }), button({
                        class: "btn btn-outline-secondary search-bar",
                        type: "submit",
                        ...(s.tooltip ? makeTooltip(s.tooltip) : {}),
                    }, i({ class: "fas fa-search" })))))
                    : "")));
/**
 * @param {object[]} sections
 * @returns {boolean}
 */
const hasMobileItems = (sections) => innerSections(sections).some((s) => s.location === "Mobile Bottom");
/**
 * @param {string} currentUrl
 * @param {object[]} sections
 * @param {string} [cls = ""]
 * @param {string} [clsLink = ""]
 * @returns {footer|string}
 */
const mobileBottomNavBar = (currentUrl, sections, cls = "", clsLink = "") => hasMobileItems(sections)
    ? footer({
        class: "bs-mobile-nav-footer d-flex justify-content-around d-sm-flex d-md-none " +
            cls,
    }, innerSections(sections).map((s) => s.location !== "Mobile Bottom"
        ? ""
        : //: s.subitems
            //? navSubitems(s)
            s.link
                ? div({
                    class: [
                        "mt-2 text-center",
                        active(currentUrl, s) ? "active" : "opacity-50",
                    ],
                }, a({
                    class: [s.style || "", clsLink],
                    href: text(s.link),
                    onclick: s.onclick ? text(s.onclick) : undefined,
                    target: s.target_blank ? "_blank" : undefined,
                }, show_icon(s.icon, "fa-lg", true), br(), small(text(s.label))))
                : ""))
    : "";
/**
 * @param {object} opts
 * @param {string} opts.name
 * @param {string} opts.logo
 * @returns {string[]}
 */
const leftNavBar = (namelogo) => {
    if (!namelogo)
        return [];
    const { name, logo } = namelogo;
    return [
        a({
            class: "navbar-brand js-scroll-trigger",
            href: isNode
                ? "/"
                : "javascript:parent.saltcorn.mobileApp.navigation.gotoEntryView()",
        }, logo &&
            img({
                src: logo,
                width: "30",
                height: "30",
                class: "mx-1 d-inline-block align-top",
                alt: "Logo",
                loading: "lazy",
            }), name),
        button({
            class: "navbar-toggler navbar-toggler-right",
            type: "button",
            "data-bs-toggle": "collapse",
            "data-bs-target": "#navbarResponsive",
            "aria-controls": "navbarResponsive",
            "aria-expanded": "false",
            "aria-label": "Toggle navigation",
        }, span({ class: "navbar-toggler-icon" })),
    ];
};
/**
 * @param {object} brand
 * @param {object[]} sections
 * @param {string} currentUrl
 * @param {object} opts
 * @param {boolean} [opts.fixedTop = true]
 * @param {string} [opts.navbar_expand = "md"]
 * @returns {string}
 */
const navbar = (brand, sections, currentUrl, opts = { fixedTop: true }) => nav({
    class: `navbar d-print-none ${navbarExpandClass(opts.navbar_expand)} ${opts.class || ""} ${opts.colorscheme ? opts.colorscheme.toLowerCase() : "navbar-light"} ${opts.fixedTop ? "fixed-top" : ""}`,
    id: "mainNav",
}, div({ class: opts.fluid ? "container-fluid" : "container" }, leftNavBar(brand), rightNavBar(currentUrl, sections, opts.navbar_expand)));
/**
 * creates an alert div (deprecated, use toast)
 * @param type
 * @param s
 * @returns
 */
const alert = (type, s) => {
    //console.log("alert", type, s,s.length)
    const realtype = type === "error" ? "danger" : type;
    const icon = realtype === "success"
        ? "fa-check-circle"
        : realtype === "danger"
            ? "fa-times-circle"
            : realtype === "warning"
                ? "fa-exclamation-triangle"
                : "";
    /* Will be using tag functions */
    return s && s.length > 0
        ? div({
            class: `alert alert-${realtype} alert-dismissible fade show`,
            role: "alert",
        }, icon ? i({ class: `fas ${icon} me-1` }) : "", s, button({
            type: "button",
            class: "btn-close",
            "data-bs-dismiss": "alert",
            "aria-label": "Close",
        }))
        : "";
};
/**
 * creates a toast div
 * @param type bootstrap type
 * @param s message to show
 * @param id optional id
 * @param title optional title (if not set, type or error for danger is used)
 * @returns
 */
const toast = (type, s, id, title) => {
    if (!s || s.length === 0)
        return "";
    else {
        const realtype = type === "error" ? "danger" : type;
        const icon = realtype === "success"
            ? "fa-check-circle"
            : realtype === "danger"
                ? "fa-times-circle"
                : realtype === "warning"
                    ? "fa-exclamation-triangle"
                    : "";
        return div({
            class: "toast show",
            ...(id ? { id: id } : {}),
            rendered: "server-side",
            type: type,
            role: "alert",
            ariaLive: "assertive",
            ariaAtomic: "true",
            style: `min-width: 350px; max-width: 50vw; width: auto; ${!isNode ? "transform: translateX(-50%);" : ""}`,
        }, div({ class: `toast-header bg-${realtype} text-white py-1` }, icon ? i({ class: `fas ${icon} me-2` }) : "", strong({ class: "me-auto" }, title ? title : type === "danger" ? "error" : type), button({
            type: "button",
            class: "btn-close btn-close-white",
            "data-bs-dismiss": "toast",
            "aria-label": "Close",
            style: "font-size: 12px;",
        })), div({ class: `toast-body py-2 fs-6 fw-bold` }, strong(s)));
    }
};
/**
 * @type {string}
 */
const navbarSolidOnScroll = script(domReady(`$(window).scroll(function () {
    if ($(window).scrollTop() >= 10) {
    $('.navbar').css('background','white');
    } else {
    $('.navbar').css('background','transparent');
    }
    });`));
/**
 * @param x
 * @param s
 */
const logit = (x, s) => {
    if (s)
        console.log(s, x);
    else
        console.log(x);
    return x;
};
/**
 * @param len
 */
const standardBreadcrumbItem = (len) => ({ href, pageGroupLink, text, postLinkText, }, ix) => li({
    class: [
        "breadcrumb-item",
        ix == len - 1 && (href ? "fw-bold" : "active"),
    ],
    "aria-current": ix == len - 1 && "page",
}, href ? a({ href }, text) : text, postLinkText ? "&nbsp;" + postLinkText : "");
/**
 * @param {object} opts
 * @param {Workflow} opts.workflow
 * @param {object} opts.step
 * @returns {string}
 */
const workflowBreadcrumbItem = ({ workflow, step, }) => workflow.steps
    .map((wfstep, ix) => li({
    class: [
        "breadcrumb-item breadcrumb-workflow",
        step.currentStep - 1 === ix && "active-step fw-bold",
    ],
}, workflow.startAtStepURL &&
    workflow.saveURL &&
    step.currentStep - 1 !== ix
    ? a({
        href: `javascript:applyViewConfig($('form.form-namespace,form#scbuildform'), '${workflow.saveURL}',()=>{location.href='${workflow.startAtStepURL(wfstep.name)}'})`,
    }, wfstep.name)
    : span(wfstep.name)))
    .join("");
/**
 * @param {object[]} crumbs
 * @returns {string}
 */
const breadcrumbs = (crumbs, right, after, center) => nav({ "aria-label": "breadcrumb" }, ol({ class: "breadcrumb" }, crumbs.map((c, ix) => c.workflow
    ? workflowBreadcrumbItem(c)
    : standardBreadcrumbItem(crumbs.length)(c, ix)), after ? li({ class: "ms-3" }, after) : "", center ? li({ class: "ms-auto me-auto" }, center) : "", right ? li({ class: center ? "" : "ms-auto" }, right) : ""));
const normaliseHeaderForMobile = (header) => {
    if (header.startsWith("/plugins"))
        return header.replace("/plugins", "sc_plugins");
    else
        return header;
};
/**
 * @param {object[]} headers
 * @returns {string}
 */
const headersInHead = (headers, isDark) => headers
    .filter((h) => h.css)
    .map((h) => `<link href="${isNode ? h.css : normaliseHeaderForMobile(h.css)}" rel="stylesheet">`)
    .join("") +
    (isDark
        ? headers
            .filter((h) => h.cssDark)
            .map((h) => `<link href="${isNode ? h.cssDark : normaliseHeaderForMobile(h.cssDark)}" rel="stylesheet">`)
            .join("")
        : "") +
    headers
        .filter((h) => h.style)
        .map((h) => `<style>${h.style}</style>`)
        .join("") +
    headers
        .filter((h) => h.headerTag)
        .map((h) => h.headerTag)
        .join("");
/**
 * @param {object[]} headers
 * @returns {string}
 */
const headersInBody = (headers = []) => headers
    .filter((h) => h.script)
    .map((h) => script({
    ...(h.defer ? { defer: true } : {}),
    src: isNode ? h.script : normaliseHeaderForMobile(h.script),
    ...(h.integrity
        ? {
            integrity: h.integrity,
            crossorigin: "anonymous",
        }
        : {}),
}, ""))
    .join("") +
    headers
        .filter((h) => h.scriptBody)
        .map((h) => script(h.scriptBody))
        .join("");
/**
 * @param {object[]} tabList
 * @returns {ul}
 */
const cardHeaderTabs = (tabList) => ul({ class: "nav nav-tabs card-header-tabs" }, tabList.map(({ href, label, active, }) => li({ class: "nav-item" }, a({ class: ["nav-link", active && "active"], href }, label))));
function validID(s) {
    return s
        ? s
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/^[^a-z]+|[^\w:.-]+/gi, "")
        : s;
}
/**
 * @param {object} opts
 * @param {object[]} opts.contents
 * @param {string[]} opts.titles
 * @param {string} opts.tabsStyle
 * @param {*} opts.ntabs
 * @param {independent} boolean
 * @param {function} go
 * @returns {ul_div}
 */
const renderTabs = ({ contents, titles, tabsStyle, ntabs, independent, bodyClass, outerClass, deeplink, disable_inactive, startClosed, acc_init_opens, serverRendered, lazyLoadViews, tabId, tabClass, contentWrapperClass, headerWrapperClass, }, go, activeTabTitle, hints, isMobile) => {
    const rndid = `tab${Math.floor(Math.random() * 16777215).toString(16)}`;
    if (tabsStyle === "Accordion")
        return (div({
            class: ["accordion", lazyLoadViews && "lazy-accoordion", outerClass],
            id: `${rndid}top`,
        }, contents.map((t, ix) => div({ class: "accordion-item" }, h2({ class: "accordion-header", id: `${rndid}head${ix}` }, button({
            class: [
                "accordion-button",
                acc_init_opens?.[ix] !== true &&
                    (ix > 0 || startClosed) &&
                    "collapsed",
            ],
            type: "button",
            onclick: disable_inactive
                ? `disable_inactive_tab_inputs('${rndid}top')`
                : undefined,
            "data-bs-toggle": "collapse",
            "data-bs-target": `#${rndid}tab${ix}`,
            "aria-expanded": ix === 0 ? "true" : "false",
            "aria-controls": `${rndid}tab${ix}`,
        }, titles[ix])), div({
            class: [
                "accordion-collapse",
                "collapse",
                (acc_init_opens?.[ix] === true ||
                    (!startClosed && ix === 0)) &&
                    "show",
            ],
            id: `${rndid}tab${ix}`,
            "aria-labelledby": `${rndid}head${ix}`,
            "data-bs-parent": independent ? undefined : `#${rndid}top`,
            "data-mdb-parent": independent ? undefined : `#${rndid}top`, //TODO fix in material instead, remove here
        }, div({ class: ["accordion-body", bodyClass || ""] }, go(t, false, ix)))))) +
            (disable_inactive
                ? script(domReady(`disable_inactive_tab_inputs('${rndid}top')`))
                : ""));
    else {
        let activeIx = serverRendered && activeTabTitle ? +activeTabTitle : 0;
        if (activeIx === -1)
            activeIx = 0;
        const maybeWrapContent = (s) => contentWrapperClass ? div({ class: contentWrapperClass }, s) : s;
        const maybeWrapHeader = (s) => headerWrapperClass ? div({ class: headerWrapperClass }, s) : s;
        const paneIds = contents.map((t, ix) => `${rndid}tab${ix}`);
        const seen = new Set();
        const hrefIds = contents.map((t, ix) => {
            if (!deeplink && !isMobile)
                return paneIds[ix];
            let id = validID(titles[ix]);
            if (!id || seen.has(id))
                id = `tab${ix}`;
            while (seen.has(id))
                id += "_";
            seen.add(id);
            return id;
        });
        const buildOnClick = (ix) => {
            const execLink = isMobile ? `execLink('#${hrefIds[ix]}');` : "";
            let result = disable_inactive
                ? `disable_inactive_tab_inputs('${rndid}'); `
                : "";
            result += execLink;
            return result ? result : undefined;
        };
        return (maybeWrapHeader(ul({
            role: "tablist",
            id: `${rndid}`,
            class: [
                "nav",
                lazyLoadViews && "lazy-tabs",
                tabsStyle === "Tabs" ? "nav-tabs" : "nav-pills",
                tabClass,
                hints?.tabClass && tabsStyle === "Tabs" && hints?.tabClass,
            ],
        }, contents.map((t, ix) => li({ class: "nav-item", role: "presentation" }, a({
            class: [
                "nav-link",
                ix === activeIx && "active",
                deeplink && "deeplink",
            ],
            onclick: buildOnClick(ix),
            id: `${rndid}link${ix}`,
            "data-bs-toggle": serverRendered ? undefined : "tab",
            "data-bs-target": serverRendered
                ? undefined
                : `#${paneIds[ix]}`,
            href: serverRendered
                ? `javascript:set_state_field('${tabId || "_tab"}', ${ix})`
                : `#${hrefIds[ix]}`,
            role: "tab",
            "aria-controls": paneIds[ix],
            "aria-selected": ix === 0 ? "true" : "false",
        }, titles[ix]))))) +
            maybeWrapContent(div({ class: "tab-content", id: `${rndid}content` }, serverRendered
                ? div({
                    class: ["tab-pane", bodyClass || "", "show active"],
                    role: "tabpanel",
                    id: paneIds[activeIx],
                    "aria-labelledby": `${rndid}link${activeIx}`,
                }, go(contents[activeIx], false, activeIx))
                : contents.map((t, ix) => div({
                    class: [
                        "tab-pane fade",
                        bodyClass || "",
                        ix === activeIx && "show active",
                    ],
                    role: "tabpanel",
                    id: paneIds[ix],
                    "aria-labelledby": `${rndid}link${ix}`,
                }, go(t, false, ix))))) +
            (disable_inactive
                ? script(domReady(`disable_inactive_tab_inputs('${rndid}')`))
                : ""));
    }
};
export { navbar, alert, toast, logit, navbarSolidOnScroll, breadcrumbs, headersInHead, headersInBody, cardHeaderTabs, mobileBottomNavBar, renderTabs, show_icon, show_icon_and_label, activeChecker, validID, navSubItemsIterator, navSubitems, rightNavBar, leftNavBar, innerSections, };
export default {
    navbar,
    alert,
    toast,
    logit,
    navbarSolidOnScroll,
    breadcrumbs,
    headersInHead,
    headersInBody,
    cardHeaderTabs,
    mobileBottomNavBar,
    renderTabs,
    show_icon,
    show_icon_and_label,
    activeChecker,
    validID,
    navSubItemsIterator,
    navSubitems,
    rightNavBar,
    leftNavBar,
    innerSections,
};
//# sourceMappingURL=layout_utils.js.map