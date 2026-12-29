import { type Signal } from 'bingox';
export { reactive, readonly, toRaw } from './deep.js';
/** A flat record with one dependency per field. Replace nested objects instead of mutating them. */
export declare function createStore<T extends Record<string, unknown>>(initial: T): {
    state: Readonly<T>;
    patch: (values: Partial<T>) => void;
    reset: () => void;
};
export declare function deepSignal<T>(initial: T): Signal<T>;
declare class MutableRecord<T extends object> {
    private readonly data;
    private readonly dep;
    constructor(data: T);
    get value(): T;
    mutate(write: (data: T) => void): void;
}
/** Subscribe once per record. Use mutate for synchronous in-place writes at any depth. */
export declare function mutable<T extends object>(data: T): MutableRecord<T>;
export { reactiveMap, reactiveSet, type ReactiveMap, type ReactiveSet } from './collections.js';
