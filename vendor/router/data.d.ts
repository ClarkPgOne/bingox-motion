import { type RouteTree } from './match.js';
/** The JSON-safe data produced for one server-rendered route. */
export interface LoaderPayload {
    readonly version: 1;
    readonly url: string;
    readonly layouts: readonly unknown[];
    readonly data?: unknown;
}
/** Serialize a server result for an application-owned script element. */
export declare function serializeLoaderPayload(payload: LoaderPayload): string;
/** Parse and validate data emitted by serializeLoaderPayload. */
export declare function parseLoaderPayload(source: string): LoaderPayload;
/** Create an inert script tag containing one request-scoped loader payload. */
export declare function loaderPayloadScript(payload: LoaderPayload, id?: string): string;
/** Read a payload emitted by loaderPayloadScript without executing page scripts. */
export declare function readLoaderPayload(root?: ParentNode, id?: string): LoaderPayload | undefined;
/** Resolve all loaders for a route on the server and return data for hydration. */
export declare function loadRouteData(routes: RouteTree, url: string, signal?: AbortSignal): Promise<LoaderPayload>;
