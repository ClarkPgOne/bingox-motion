import type { Child, Component } from 'bingox';
export type RouteLoadContext = {
    params: Record<string, string>;
    query: URLSearchParams;
    signal: AbortSignal;
    /** The nearest parent loader result, if one exists. */
    parent: unknown;
    /** All ancestor loader results, ordered from the outer layout inward. */
    parents: readonly unknown[];
};
export type RouteLoader<T = unknown> = (context: RouteLoadContext) => T | PromiseLike<T>;
/** Load route code or other static resources without mounting the route. */
export type RoutePreload = () => unknown | PromiseLike<unknown>;
/** Build a stable cache key for one route loader invocation. */
export type RouteCacheKey = string | ((context: RouteLoadContext) => string);
/** Optional freshness policy for a route loader. */
export interface RouteCachePolicy {
    key?: RouteCacheKey;
    maxAge?: number;
    staleWhileRevalidate?: number;
}
/** Render a recoverable route failure without replacing the accepted page. */
export type RouteErrorView = Component<RouteErrorProps>;
export interface RouteErrorProps extends RouteProps {
    error: unknown;
    retry: () => Promise<boolean>;
}
export interface RouteOptions {
    preload?: RoutePreload;
    error?: RouteErrorView;
    cache?: RouteCachePolicy;
}
export type RouteProps = {
    params: Record<string, string>;
    query: URLSearchParams;
    data?: unknown;
};
export type Routes = Record<string, RouteEntry>;
export interface LayoutProps extends RouteProps {
    /** A reactive outlet. Render once inside the layout. */
    children: () => Child;
}
export interface RouteDefinition {
    component: Component<RouteProps>;
    load?: RouteLoader;
    preload?: RoutePreload;
    error?: RouteErrorView;
    cache?: RouteCachePolicy;
}
export interface LayoutDefinition {
    layout: Component<LayoutProps>;
    children: RouteTree;
    load?: RouteLoader;
    preload?: RoutePreload;
    error?: RouteErrorView;
    cache?: RouteCachePolicy;
}
export type RouteEntry = Component<RouteProps> | RouteDefinition | LayoutDefinition;
export interface RouteTree {
    [path: string]: RouteEntry;
}
export interface MatchedLayout {
    pattern: string;
    path: string;
    layout: Component<LayoutProps>;
    load?: RouteLoader;
    preload?: RoutePreload;
    error?: RouteErrorView;
    cache?: RouteCachePolicy;
    data?: unknown;
}
export interface RouteMatch extends RouteProps {
    url: string;
    path: string;
    pattern: string | null;
    page: Component<RouteProps> | undefined;
    load?: RouteLoader;
    preload?: RoutePreload;
    error?: RouteErrorView;
    cache?: RouteCachePolicy;
    data?: unknown;
    layouts: readonly MatchedLayout[];
}
/** Define a page with an optional request-aware loader. */
export declare function route(component: Component<RouteProps>, load?: RouteLoader, options?: RouteOptions): RouteDefinition;
/** Define a nested layout with an optional request-aware loader. */
export declare function layout(shell: Component<LayoutProps>, children: RouteTree, load?: RouteLoader, options?: RouteOptions): LayoutDefinition;
export declare function localURL(url: string): string;
export declare function createMatcher(routes: RouteTree): (url: string) => RouteMatch;
/** Match an application path on the server or in a browser without setting up a listener. */
export declare function matchRoute(routes: RouteTree, url: string): RouteMatch;
