/**
 * Type guard for {@link AbstractPlugin}.
 * @param object - the value to test
 * @returns true if object is an {@link AbstractPlugin}
 */
export const instanceOfPlugin = (object) => {
    return (object && "name" in object && "location" in object && "source" in object);
};
//# sourceMappingURL=abstract_plugin.js.map