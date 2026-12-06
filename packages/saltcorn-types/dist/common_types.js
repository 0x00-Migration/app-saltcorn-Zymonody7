/**
 * Type guard for {@link ErrorMessage}.
 * @param object - the value to test
 * @returns true if object is an {@link ErrorMessage}
 */
export const instanceOfErrorMsg = (object) => {
    return object && "error" in object;
};
/**
 * Type guard for {@link SuccessMessage}.
 * @param object - the value to test
 * @returns true if object is a {@link SuccessMessage}
 */
export const instanceOfSuccessMsg = (object) => {
    return object && "success" in object;
};
/**
 * Type guard for {@link Type}.
 * @param object - the value to test
 * @returns true if object is a {@link Type} (not a bare type-name string)
 */
export function instanceOfType(object) {
    return object && typeof object !== "string";
}
//# sourceMappingURL=common_types.js.map