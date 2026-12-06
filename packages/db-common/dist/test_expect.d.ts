declare const beforeAll: (fn: any) => void;
declare const afterAll: (fn: any) => void;
declare const beforeEach: (fn: any) => void;
declare const afterEach: (fn: any) => void;
declare const describe: any;
declare const it: any;
declare const test: any;
export { describe, it, test, beforeAll, afterAll, beforeEach, afterEach, };
declare class ArrayContaining {
    readonly sample: any[];
    constructor(sample: any[]);
    matches(actual: any): boolean;
}
declare class ObjectContaining {
    readonly sample: any;
    constructor(sample: any);
    matches(actual: any): boolean;
}
declare class Any {
    readonly sample: any;
    constructor(sample: any);
    matches(actual: any): boolean;
}
declare class Expectation {
    private readonly actual;
    private readonly isNot;
    constructor(actual: any, isNot?: boolean);
    get not(): Expectation;
    get rejects(): AsyncExpectation;
    get resolves(): AsyncExpectation;
    private assertPass;
    private show;
    toBe(expected: any): void;
    toEqual(expected: any): void;
    toStrictEqual(expected: any): void;
    toContain(expected: any): void;
    toContainEqual(expected: any): void;
    toMatchObject(expected: any): void;
    toMatch(expected: RegExp | string): void;
    toHaveLength(length: number): void;
    toBeDefined(): void;
    toBeUndefined(): void;
    toBeNull(): void;
    toBeTruthy(): void;
    toBeFalsy(): void;
    toBeGreaterThan(n: number): void;
    toBeLessThan(n: number): void;
    toBeGreaterThanOrEqual(n: number): void;
    toBeLessThanOrEqual(n: number): void;
    toHaveProperty(path: string | (string | number)[], ...rest: any[]): void;
    toBeInstanceOf(cls: any): void;
    toThrow(expected?: any): void;
    toHaveBeenCalled(): void;
    toBeCalled(): void;
    toHaveBeenCalledWith(...expected: any[]): void;
    toHaveBeenLastCalledWith(...expected: any[]): void;
    toHaveBeenCalledTimes(n: number): void;
}
declare class AsyncExpectation {
    private readonly actual;
    private readonly wantReject;
    private readonly isNot;
    constructor(actual: any, wantReject: boolean, isNot: boolean);
    private settle;
    private settledExpectation;
    toThrow(expected?: any): Promise<void>;
    toBe(expected: any): Promise<void>;
    toEqual(expected: any): Promise<void>;
    toStrictEqual(expected: any): Promise<void>;
}
interface ExpectFn {
    (actual: any): Expectation;
    arrayContaining: (sample: any[]) => ArrayContaining;
    objectContaining: (sample: any) => ObjectContaining;
    any: (sample: any) => Any;
    assertions: (n: number) => void;
}
export declare const expect: ExpectFn;
export declare const fn: (impl?: (...args: any[]) => any) => any;
declare function mockFn(name: string, factory?: () => any): void;
export declare const jest: {
    setTimeout: (_ms?: number) => void;
    fn: (impl?: (...args: any[]) => any) => any;
    spyOn: (obj: any, method: string) => any;
    mock: typeof mockFn;
    clearAllMocks: () => void;
    restoreAllMocks: () => void;
};
//# sourceMappingURL=test_expect.d.ts.map