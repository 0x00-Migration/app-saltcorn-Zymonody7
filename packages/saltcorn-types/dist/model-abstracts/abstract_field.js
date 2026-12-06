/**
 * Type guard for {@link AbstractField}.
 * @param object - the value to test
 * @returns true if object is an {@link AbstractField}
 */
export const instanceOfField = (object) => {
    return object && "name" in object && "input_type" in object;
};
//# sourceMappingURL=abstract_field.js.map