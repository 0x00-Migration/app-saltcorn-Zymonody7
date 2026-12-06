/**
 * Type guard for {@link AbstractPage}.
 * @param object - the value to test
 * @returns true if object is an {@link AbstractPage}
 */
export const instanceOfPage = (object) => {
    return object && "name" in object && "layout" in object;
};
//# sourceMappingURL=abstract_page.js.map