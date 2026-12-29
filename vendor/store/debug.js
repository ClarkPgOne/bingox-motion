import { onCleanup } from "bingox";
import { captureStore, signal } from "bingox/debug";
import { deepSignal as plainSignal, reactive as wrap } from "./index.js";
import { Handler, handlerOf, RAW } from "./deep.js";
const observers = /* @__PURE__ */ new WeakMap();
function path(base, key) {
  if (typeof key === "symbol")
    return base + "[" + String(key) + "]";
  if (/^[a-zA-Z_$][\w$]*$/.test(key))
    return base + "." + key;
  return base + "[" + (/^(0|[1-9]\d*)$/.test(key) ? key : JSON.stringify(key)) + "]";
}
class Branch {
  watch;
  name;
  parent;
  key;
  ref;
  children = /* @__PURE__ */ new Map();
  constructor(handler, watch, name, parent, key) {
    this.watch = watch;
    this.name = name;
    this.parent = parent;
    this.key = key;
    this.ref = new WeakRef(handler);
    let bindings = observers.get(handler);
    if (!bindings) {
      observers.set(handler, bindings = /* @__PURE__ */ new Map());
      Object.setPrototypeOf(handler, DebugHandler.prototype);
    }
    bindings.set(watch, this);
  }
  child(key, value) {
    const handler = handlerOf(value);
    const previous = this.children.get(key);
    if (previous && previous.ref.deref() === handler && handler)
      return;
    previous?.release();
    if (!handler)
      return;
    const alias = observers.get(handler)?.get(this.watch);
    if (alias) {
      for (let at = this; at; at = at.parent)
        if (alias === at)
          return;
      alias.release();
    }
    this.children.set(key, new Branch(handler, this.watch, path(this.name, key), this, key));
  }
  release() {
    this.parent?.children.delete(this.key);
    for (const child of this.children.values())
      child.release();
    const handler = this.ref.deref();
    if (!handler)
      return;
    const bindings = observers.get(handler);
    bindings.delete(this.watch);
    if (!bindings.size) {
      observers.delete(handler);
      Object.setPrototypeOf(handler, Handler.prototype);
    }
  }
}
class DebugHandler extends Handler {
  get(target, key, receiver) {
    const value = super.get(target, key, receiver);
    if (key === RAW || typeof value === "function" && !Object.hasOwn(target, key))
      return value;
    observers.get(this)?.forEach((branch) => {
      branch.watch.read(path(branch.name, key));
      if (typeof value === "object" || branch.children.has(key))
        branch.child(key, value);
    });
    return value;
  }
  has(target, key) {
    if (key !== RAW)
      observers.get(this)?.forEach((b) => b.watch.read(path(b.name, key)));
    return super.has(target, key);
  }
  ownKeys(target) {
    observers.get(this)?.forEach((b) => b.watch.read(b.name));
    return super.ownKeys(target);
  }
  set(target, key, value, receiver) {
    if (handlerOf(receiver) !== this)
      return super.set(target, key, value, receiver);
    const prior = Reflect.getOwnPropertyDescriptor(target, key);
    const length = Array.isArray(target) ? target.length : void 0;
    const ok = super.set(target, key, value, receiver);
    const next = Reflect.getOwnPropertyDescriptor(target, key);
    if (ok && next && "value" in next && (!prior || !Object.is(prior.value, next.value))) {
      observers.get(this)?.forEach((b) => {
        b.child(key, value);
        if (key !== "length" || length === void 0)
          b.watch.write(path(b.name, key), prior?.value, next.value);
      });
    }
    if (length !== void 0) {
      const size = target.length;
      if (size !== length)
        observers.get(this)?.forEach((b) => {
          if (size < length)
            for (const [k, child] of b.children) {
              if (typeof k === "string" && String(+k) === k && +k >= size && +k < length)
                child.release();
            }
          b.watch.write(b.name + ".length", length, size);
        });
    }
    return ok;
  }
  deleteProperty(target, key) {
    const previous = Reflect.getOwnPropertyDescriptor(target, key);
    const ok = super.deleteProperty(target, key);
    if (ok && previous)
      observers.get(this)?.forEach((b) => {
        b.children.get(key)?.release();
        b.watch.write(path(b.name, key), previous.value, void 0);
      });
    return ok;
  }
}
function observe(name) {
  let watch = captureStore();
  if (!watch)
    return;
  let root;
  onCleanup(() => {
    root?.release();
    root = watch = void 0;
  });
  return (value) => {
    if (!watch)
      return;
    const handler = handlerOf(value);
    if (root && root.ref.deref() === handler)
      return;
    root?.release();
    root = handler ? new Branch(handler, watch, name) : void 0;
  };
}
function reactive(initial, name) {
  const proxy = wrap(initial);
  if (name !== void 0)
    observe(name)?.(proxy);
  return proxy;
}
function deepSignal(initial, name) {
  if (name === void 0)
    return plainSignal(initial);
  const attach = observe(name);
  if (!attach)
    return plainSignal(initial);
  const proxy = (value) => value !== null && typeof value === "object" ? wrap(value) : value;
  const first = proxy(initial);
  const state = signal(first, name);
  attach(first);
  return {
    get value() {
      return state.value;
    },
    set value(next) {
      const wrapped = proxy(next);
      attach(wrapped);
      state.value = wrapped;
    }
  };
}
export {
  deepSignal,
  reactive
};
