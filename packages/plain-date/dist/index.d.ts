/**
 * PlainDate: Date without time and timezone, drop-in compatible with Date
 * @module
 */
declare class PlainDate {
    year: number;
    month: number;
    day: number;
    is_invalid?: boolean;
    constructor();
    constructor(year: number, month: number, day: number);
    constructor(epochMs: number);
    constructor(isoString: string);
    constructor(date: Date);
    constructor(plainDate: PlainDate);
    copyFromPlainDate(pd: PlainDate): void;
    static from(dateLike: string | number | Date | PlainDate): PlainDate;
    static parse(dateStr: string): PlainDate;
    static fromDate(date: Date): PlainDate;
    isValid(): boolean;
    getFullYear(): number;
    getMonth(): number;
    getDate(): number;
    getDay(): number;
    getTime(): number;
    toString(): string;
    toDateString(): string;
    toISOString(): string;
    toISODateString(): string;
    valueOf(): number;
    equals(other: string | number | Date | PlainDate): boolean;
    addDays(days: number): PlainDate;
    setMonth(month: number, day?: number): number;
    setDate(day: number): number;
    setYear(year: number): number;
    toJSON(): string | null;
    toDate(): Date;
    toLocaleDateString(...args: any[]): string;
    toLocaleString(...args: any[]): string;
    toLocaleDate(locale?: string, options?: Intl.DateTimeFormatOptions): string;
    toUTCString(): string;
    toUTCDate(): string;
    [Symbol.toPrimitive](hint: "number" | "string" | "default"): number | string | null;
}
export default PlainDate;
//# sourceMappingURL=index.d.ts.map