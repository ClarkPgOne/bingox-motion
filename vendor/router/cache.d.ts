/** A route data producer used by the adapter-neutral cache. */
export type CacheLoader<T> = () => T | PromiseLike<T>;
export type RouteCacheEvent = {
    type: 'hit' | 'stale' | 'miss' | 'revalidate';
    key: string;
} | {
    type: 'set' | 'error';
    key: string;
    error?: unknown;
} | {
    type: 'invalidate' | 'evict';
    key: string;
} | {
    type: 'clear';
    key?: undefined;
};
export interface RouteCacheOptions {
    /** Clock used for expiry checks. Defaults to Date.now. */
    now?: () => number;
    /** Fresh lifetime in milliseconds. Defaults to 30 seconds. */
    maxAge?: number;
    /** Additional stale-while-revalidate lifetime in milliseconds. Defaults to 60 seconds. */
    staleWhileRevalidate?: number;
    /** Maximum number of values retained by this cache. Defaults to unlimited. */
    maxEntries?: number;
    /** Observe cache activity without changing cache behavior. */
    onEvent?: (event: RouteCacheEvent) => void;
}
export interface RouteCacheReadOptions {
    maxAge?: number;
    staleWhileRevalidate?: number;
}
export interface RouteCache {
    /** Read a value, reusing fresh data and refreshing stale data in the background. */
    get<T>(key: string, load: CacheLoader<T>, options?: RouteCacheReadOptions): Promise<T>;
    /** Force a refresh while retaining the previous value as a failure fallback. */
    revalidate<T>(key: string, load: CacheLoader<T>, options?: RouteCacheReadOptions): Promise<T>;
    /** Read a cached value without starting a load. */
    peek<T = unknown>(key: string): T | undefined;
    has(key: string): boolean;
    invalidate(key: string): void;
    clear(): void;
    readonly size: number;
}
/**
 * Create an in-memory cache for route data and incremental static regeneration.
 * Storage and deployment invalidation can wrap this small interface without
 * adding an adapter to the runtime or the core bundle.
 */
export declare function createRouteCache(options?: RouteCacheOptions): RouteCache;
