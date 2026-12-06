/**
 * @category saltcorn-markup
 * @module layout_utils
 */
/**
 * check if a link should be highlighted as active
 * @param link link to check
 * @param currentUrl current URL
 * @returns true if the link is active
 */
declare const activeChecker: (link: string, currentUrl: string) => boolean;
type SectionOpts = {
    location: string;
    subitems: SectionOpts[];
    link: string;
    onclick?: string;
    items?: SectionOpts[];
    type?: string;
    icon?: string;
    label: string;
    target_blank?: boolean;
    style?: string;
    class?: string;
    tooltip?: string;
    isUser?: boolean;
};
/**
 * @param {object[]} [sections]
 * @returns {object[]}
 */
declare const innerSections: (sections: SectionOpts[]) => SectionOpts[];
type NavSubItemsOpts = Pick<SectionOpts, "label" | "subitems" | "icon" | "isUser" | "tooltip">;
declare const show_icon: (icon: string | undefined, cls?: string, no_fw?: Boolean) => string;
declare const show_icon_and_label: (icon: string | undefined, label: string, cls?: string) => string;
declare const navSubItemsIterator: (si: SectionOpts) => string;
/**
 * @param {object} opts
 * @param {string} opts.label
 * @param {object[]} opts.subitems
 * @param {string} [opts.icon]
 * @param {boolean} opts.isUser
 * @returns {li}
 */
declare const navSubitems: ({ label, subitems, icon, isUser, tooltip, }: NavSubItemsOpts) => string;
/**
 * @param {string} currentUrl
 * @param {object[]} sections
 * @param {string} [expand = "md"] breakpoint at which the menu items are shown
 * @returns {div}
 */
declare const rightNavBar: (currentUrl: string, sections: SectionOpts[], expand?: string) => string;
/**
 * @param {string} currentUrl
 * @param {object[]} sections
 * @param {string} [cls = ""]
 * @param {string} [clsLink = ""]
 * @returns {footer|string}
 */
declare const mobileBottomNavBar: (currentUrl: string, sections: SectionOpts[], cls?: string, clsLink?: string) => string;
type LeftNavBarOpts = {
    name: string;
    logo: string;
};
/**
 * @param {object} opts
 * @param {string} opts.name
 * @param {string} opts.logo
 * @returns {string[]}
 */
declare const leftNavBar: (namelogo?: LeftNavBarOpts) => string[];
/**
 * @param {object} brand
 * @param {object[]} sections
 * @param {string} currentUrl
 * @param {object} opts
 * @param {boolean} [opts.fixedTop = true]
 * @param {string} [opts.navbar_expand = "md"]
 * @returns {string}
 */
declare const navbar: (brand: LeftNavBarOpts, sections: SectionOpts[], currentUrl: string, opts?: {
    fixedTop: boolean;
    class?: string;
    colorscheme?: string;
    fluid?: boolean;
    navbar_expand?: string;
}) => string;
/**
 * creates an alert div (deprecated, use toast)
 * @param type
 * @param s
 * @returns
 */
declare const alert: (type: string, s: string) => string;
/**
 * creates a toast div
 * @param type bootstrap type
 * @param s message to show
 * @param id optional id
 * @param title optional title (if not set, type or error for danger is used)
 * @returns
 */
declare const toast: (type: string, s: string, id?: string, title?: string) => string;
/**
 * @type {string}
 */
declare const navbarSolidOnScroll: string;
/**
 * @param x
 * @param s
 */
declare const logit: (x: any, s: any) => any;
declare namespace Workflow {
    type WorkflowOpts = {
        steps: StepsOpts[];
        startAtStepURL?: (stepName: string) => string;
        saveURL: string;
    };
    type StepsOpts = {
        currentStep: number;
        name: string;
    };
    type BreadcrumbItemOpts = {
        workflow: WorkflowOpts;
        step: StepsOpts;
        href?: string;
        pageGroupLink?: boolean;
        text: string;
        postLinkText?: string;
    };
}
/**
 * @param {object[]} crumbs
 * @returns {string}
 */
declare const breadcrumbs: (crumbs: Workflow.BreadcrumbItemOpts[], right: any, after: any, center?: any) => string;
/**
 * @param {object[]} headers
 * @returns {string}
 */
declare const headersInHead: (headers: {
    script: string;
    scriptBody?: string;
    defer?: boolean;
    integrity?: string;
    css: string;
    cssDark: string;
    style?: string;
    headerTag: string;
}[], isDark?: boolean) => string;
/**
 * @param {object[]} headers
 * @returns {string}
 */
declare const headersInBody: (headers?: {
    script: string;
    scriptBody?: string;
    defer?: boolean;
    integrity?: string;
    css?: string;
    cssDark?: string;
    style?: string;
    headerTag?: string;
}[]) => string;
/**
 * @param {object[]} tabList
 * @returns {ul}
 */
declare const cardHeaderTabs: (tabList: {
    href: string;
    label: string;
    active?: boolean;
}[]) => string;
declare namespace LayoutExports {
    type RenderTabsOpts = {
        contents: any[];
        titles: string[];
        tabsStyle: string;
        ntabs?: any;
        deeplink?: boolean;
        serverRendered?: boolean;
        lazyLoadViews?: boolean;
        tabId?: string;
        bodyClass?: string;
        outerClass?: string;
        independent: boolean;
        startClosed?: boolean;
        disable_inactive?: boolean;
        acc_init_opens?: boolean[];
        tabClass?: string;
        contentWrapperClass?: string | string[];
        headerWrapperClass?: string | string[];
    };
}
type RenderTabsOpts = LayoutExports.RenderTabsOpts;
declare function validID(s: string): string;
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
declare const renderTabs: ({ contents, titles, tabsStyle, ntabs, independent, bodyClass, outerClass, deeplink, disable_inactive, startClosed, acc_init_opens, serverRendered, lazyLoadViews, tabId, tabClass, contentWrapperClass, headerWrapperClass, }: RenderTabsOpts, go: (segment: any, isTop: boolean, ix: number) => any, activeTabTitle?: string, hints?: {
    tabClass?: string;
}, isMobile?: boolean) => string;
export { navbar, alert, toast, logit, navbarSolidOnScroll, breadcrumbs, headersInHead, headersInBody, cardHeaderTabs, mobileBottomNavBar, renderTabs, show_icon, show_icon_and_label, activeChecker, validID, navSubItemsIterator, navSubitems, rightNavBar, leftNavBar, innerSections, };
declare const _default: {
    navbar: (brand: LeftNavBarOpts, sections: SectionOpts[], currentUrl: string, opts?: {
        fixedTop: boolean;
        class?: string;
        colorscheme?: string;
        fluid?: boolean;
        navbar_expand?: string;
    }) => string;
    alert: (type: string, s: string) => string;
    toast: (type: string, s: string, id?: string, title?: string) => string;
    logit: (x: any, s: any) => any;
    navbarSolidOnScroll: string;
    breadcrumbs: (crumbs: Workflow.BreadcrumbItemOpts[], right: any, after: any, center?: any) => string;
    headersInHead: (headers: {
        script: string;
        scriptBody?: string;
        defer?: boolean;
        integrity?: string;
        css: string;
        cssDark: string;
        style?: string;
        headerTag: string;
    }[], isDark?: boolean) => string;
    headersInBody: (headers?: {
        script: string;
        scriptBody?: string;
        defer?: boolean;
        integrity?: string;
        css?: string;
        cssDark?: string;
        style?: string;
        headerTag?: string;
    }[]) => string;
    cardHeaderTabs: (tabList: {
        href: string;
        label: string;
        active?: boolean;
    }[]) => string;
    mobileBottomNavBar: (currentUrl: string, sections: SectionOpts[], cls?: string, clsLink?: string) => string;
    renderTabs: ({ contents, titles, tabsStyle, ntabs, independent, bodyClass, outerClass, deeplink, disable_inactive, startClosed, acc_init_opens, serverRendered, lazyLoadViews, tabId, tabClass, contentWrapperClass, headerWrapperClass, }: RenderTabsOpts, go: (segment: any, isTop: boolean, ix: number) => any, activeTabTitle?: string, hints?: {
        tabClass?: string;
    }, isMobile?: boolean) => string;
    show_icon: (icon: string | undefined, cls?: string, no_fw?: Boolean) => string;
    show_icon_and_label: (icon: string | undefined, label: string, cls?: string) => string;
    activeChecker: (link: string, currentUrl: string) => boolean;
    validID: typeof validID;
    navSubItemsIterator: (si: SectionOpts) => string;
    navSubitems: ({ label, subitems, icon, isUser, tooltip, }: NavSubItemsOpts) => string;
    rightNavBar: (currentUrl: string, sections: SectionOpts[], expand?: string) => string;
    leftNavBar: (namelogo?: LeftNavBarOpts) => string[];
    innerSections: (sections: SectionOpts[]) => SectionOpts[];
};
export default _default;
//# sourceMappingURL=layout_utils.d.ts.map