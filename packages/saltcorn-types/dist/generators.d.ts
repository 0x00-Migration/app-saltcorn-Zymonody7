/**
 * Random test-data generators, used by field types' `presets`/fuzz tests.
 * @category saltcorn-types
 * @module generators
 */
/**
 * A random number between lo and hi.
 * @param lo - lower bound (inclusive)
 * @param hi - upper bound (exclusive)
 * @returns a random number in [lo, hi)
 */
export declare const num_between: (lo: number, hi: number) => number;
/**
 * A random element of an array-like value.
 * @param vs - the array-like value to pick from
 * @returns a randomly chosen element of vs
 */
export declare const oneOf: (vs: NonNullable<any>) => any;
/**
 * A random alphanumeric string, at least minLength characters, never one of excludes.
 * @param minLength - shortest string to allow (default 0)
 * @param excludes - values that must not be returned; a match is retried
 * @returns the generated string
 */
export declare const generateString: (minLength?: number, excludes?: string[]) => string;
/**
 * A random boolean.
 * @returns true or false with equal probability
 */
export declare const generateBool: () => boolean;
declare const _default: {
    generateBool: () => boolean;
    num_between: (lo: number, hi: number) => number;
    oneOf: (vs: NonNullable<any>) => any;
    generateString: (minLength?: number, excludes?: string[]) => string;
};
export default _default;
//# sourceMappingURL=generators.d.ts.map