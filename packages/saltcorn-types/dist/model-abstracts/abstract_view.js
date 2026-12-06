/**
 * Type guard for {@link AbstractView}.
 * @param object - the value to test
 * @returns true if object is an {@link AbstractView}
 */
export const instanceOfView = (object) => {
    return object && "name" in object && "viewtemplate" in object;
};
//# sourceMappingURL=abstract_view.js.map