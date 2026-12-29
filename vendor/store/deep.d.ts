import { Dependency } from 'bingox';
type Key = string | symbol;
export declare const RAW: unique symbol;
/** Return the original object behind a reactive or readonly proxy. */
export declare function toRaw<T>(value: T): T;
export declare class Handler extends Dependency implements ProxyHandler<object> {
    protected first: Dependency['first'];
    private field?;
    private fields?;
    private child?;
    private wrapped?;
    private watchOther;
    private trigger;
    get(target: object, key: Key, receiver: object): any;
    defineProperty(target: object, key: Key, desc: PropertyDescriptor): boolean;
    has(target: object, key: Key): boolean;
    ownKeys(target: object): (string | symbol)[];
    set(target: object, key: Key, input: unknown, receiver: object): boolean;
    private writeOther;
    deleteProperty(target: object, key: Key): boolean;
    private truncate;
}
/** Lazily observe plain data. Native objects and class instances retain their original receivers. */
export declare function reactive<T extends object>(value: T): T;
export declare function handlerOf(value: unknown): Handler | undefined;
/** Create a deeply readonly view without mutating the source object. */
export declare function readonly<T extends object>(value: T): Readonly<T>;
export {};
