import { type Child } from 'bingox';
import { type RouteTree, type RouteMatch, type RouteErrorView } from './match.js';
import { type LoaderPayload } from './data.js';
import type { RouteCache } from './cache.js';
export { loadRouteData, loaderPayloadScript, parseLoaderPayload, readLoaderPayload, serializeLoaderPayload, type LoaderPayload, } from './data.js';
export { createRouteCache, type CacheLoader, type RouteCache, type RouteCacheOptions, type RouteCacheReadOptions, type RouteCacheEvent, } from './cache.js';
export { matchRoute, route, layout, type LayoutProps, type MatchedLayout, type LayoutDefinition, type RouteDefinition, type RouteEntry, type RouteLoadContext, type RouteLoader, type RoutePreload, type RouteOptions, type RouteErrorProps, type RouteErrorView, type RouteCacheKey, type RouteCachePolicy, type RouteProps, type Routes, type RouteTree, type RouteMatch, } from './match.js';
export type GuardDecision = boolean | string | void;
type GuardResult = GuardDecision | PromiseLike<GuardDecision>;
export interface RouterOptions<Decision extends GuardResult = GuardResult> {
    mode?: 'hash' | 'history';
    /** History mode only. Application URLs passed to navigate and matchRoute omit this prefix. */
    base?: string;
    /** Return a local URL to redirect, false to cancel, or true/undefined to continue. */
    beforeEach?: (to: RouteMatch, from: RouteMatch | null, signal: AbortSignal) => Decision;
    /** A serialized or parsed server loader result used for the initial route only. */
    loaderData?: LoaderPayload | string;
    /** Fallback for route loader failures when a route does not define its own error view. */
    errorView?: RouteErrorView;
    /** Restore scroll and focused controls when a history entry is revisited. Disabled by default. */
    restoreState?: boolean | NavigationStateOptions;
    /** Preload internal route links when they receive pointer or keyboard intent. */
    prefetch?: boolean;
    /** Optional cache used by route and layout loaders that declare a cache policy. */
    cache?: RouteCache;
}
export interface NavigationStateOptions {
    /** Restore window scroll coordinates stored on the history entry. */
    scroll?: boolean;
    /** Restore a focused control identified by its id or name. */
    focus?: boolean;
}
type Navigation = boolean | Promise<boolean>;
export interface Router<Result extends Navigation = Navigation> {
    readonly path: string;
    readonly url: string | null;
    readonly pending: boolean;
    readonly error: unknown;
    /** The latest page loader result, if the active route defines one. */
    readonly data: unknown;
    /** True while the active navigation is loading route data. */
    readonly dataPending: boolean;
    /** The latest route data error, if loading failed. */
    readonly dataError: unknown;
    /** Completion of the latest navigation, including browser-initiated transitions. */
    readonly ready: Promise<boolean>;
    href(url: string): string;
    navigate(url: string, replace?: boolean): Result;
    /** Preload route metadata and code without changing the current location. */
    preload(url: string): Promise<boolean>;
    /** Alias for preload, intended for link intent handlers. */
    prefetch(url: string): Promise<boolean>;
    View(): () => Child;
}
/** Create inside a component or root. Fully synchronous guards still return booleans. */
export declare function createRouter(routes: RouteTree, options?: RouterOptions<GuardDecision>): Router<boolean>;
export declare function createRouter(routes: RouteTree, options?: RouterOptions): Router;
