type AsyncConsumer<T> = (subString: T) => Promise<void>;
export default function async_json_stream<T>(filename: string, asyncF: AsyncConsumer<T>): Promise<void>;
export {};
//# sourceMappingURL=async_json_stream.d.ts.map