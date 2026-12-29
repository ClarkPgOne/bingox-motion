import { type Signal } from 'bingox';
export declare function reactive<T extends object>(initial: T, name?: string): T;
export declare function deepSignal<T>(initial: T, name?: string): Signal<T>;
