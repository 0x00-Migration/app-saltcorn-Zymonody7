import type { IWhiteList } from "xss";
import type { GeneratedTagName } from "./generated_tags.js";
export type Falsy = null | false | 0 | undefined;
export type ClassVal = string | Falsy | (string | Falsy)[];
export type StyleVal = string | null | (string | Falsy)[] | {
    [key: string]: string | number | Falsy;
};
export type AttributeVal = string | boolean | number | undefined | null;
export type Element = string | number | boolean | null | undefined | Element[];
export type Attributes = {
    [attribute: string]: AttributeVal | ClassVal | StyleVal;
    class?: ClassVal;
    style?: StyleVal;
};
export type TagFunction = (attributes_or_first_child?: Attributes | Element, ...children: Element[]) => string;
type TagNames = GeneratedTagName;
type TagFunctionExports = {
    [key in TagNames]: TagFunction;
};
export interface TagExports extends TagFunctionExports {
    genericElement: (tagName: string, attributes_or_first_child?: Attributes | Element, ...children: Element[]) => string;
    with_curScript: (js: string) => string;
    domReady: (js: string) => string;
    text: (t: string | number, customWhiteList?: IWhiteList) => string;
    text_attr: (t: string | number) => string;
    escape: (t: string) => string;
    nbsp: string;
    mkTag: (tnm: string, voidTag?: boolean) => TagFunction;
}
export {};
//# sourceMappingURL=types.d.ts.map