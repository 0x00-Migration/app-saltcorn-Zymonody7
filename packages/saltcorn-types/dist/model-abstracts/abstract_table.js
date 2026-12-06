/**
 * Type guard for {@link AbstractTable}.
 * @param object - the value to test
 * @returns true if object is an {@link AbstractTable}
 */
export const instanceOfTable = (object) => {
    return (object &&
        "name" in object &&
        "fields" in object &&
        Array.isArray(object.fields));
};
//# sourceMappingURL=abstract_table.js.map