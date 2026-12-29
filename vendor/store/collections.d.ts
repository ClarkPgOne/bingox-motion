/** A Map wrapper with opt-in key and iteration dependencies. */
export interface ReactiveMap<K, V> {
    readonly size: number;
    get(key: K): V | undefined;
    has(key: K): boolean;
    set(key: K, value: V): this;
    delete(key: K): boolean;
    clear(): void;
    keys(): IterableIterator<K>;
    values(): IterableIterator<V>;
    entries(): IterableIterator<[K, V]>;
    [Symbol.iterator](): IterableIterator<[K, V]>;
    forEach(callback: (value: V, key: K, map: ReactiveMap<K, V>) => void, thisArg?: unknown): void;
}
/** A Set wrapper with opt-in membership and iteration dependencies. */
export interface ReactiveSet<T> {
    readonly size: number;
    has(value: T): boolean;
    add(value: T): this;
    delete(value: T): boolean;
    clear(): void;
    keys(): IterableIterator<T>;
    values(): IterableIterator<T>;
    entries(): IterableIterator<[T, T]>;
    [Symbol.iterator](): IterableIterator<T>;
    forEach(callback: (value: T, key: T, set: ReactiveSet<T>) => void, thisArg?: unknown): void;
}
/** Wrap a Map in an opt-in reactive collection. The default deep proxy leaves Maps untouched. */
export declare function reactiveMap<K, V>(source?: Map<K, V>): ReactiveMap<K, V>;
/** Wrap a Set in an opt-in reactive collection. The default deep proxy leaves Sets untouched. */
export declare function reactiveSet<T>(source?: Set<T>): ReactiveSet<T>;
