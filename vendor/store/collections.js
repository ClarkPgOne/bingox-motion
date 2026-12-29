import { createDependency, isTracking } from "bingox";
import { reactive, toRaw } from "./deep.js";
const wrappers = /* @__PURE__ */ new WeakMap();
function unwrap(value) {
  return value !== null && (typeof value === "object" || typeof value === "function") ? toRaw(value) : value;
}
function wrap(value) {
  return value !== null && typeof value === "object" ? reactive(value) : value;
}
function track(dep) {
  if (isTracking())
    dep.track();
}
class MapImpl {
  source;
  keyDeps = /* @__PURE__ */ new Map();
  iterate = createDependency();
  constructor(source) {
    this.source = source;
  }
  key(key) {
    let dep = this.keyDeps.get(key);
    if (!dep)
      this.keyDeps.set(key, dep = createDependency());
    return dep;
  }
  readKey(key) {
    if (isTracking())
      this.key(key).track();
  }
  notifyKey(key) {
    const dep = this.keyDeps.get(key);
    if (!dep)
      return;
    dep.notify();
    if (dep.empty)
      this.keyDeps.delete(key);
  }
  get size() {
    track(this.iterate);
    return this.source.size;
  }
  get(key) {
    const rawKey = unwrap(key);
    this.readKey(rawKey);
    return wrap(this.source.get(rawKey));
  }
  has(key) {
    const rawKey = unwrap(key);
    this.readKey(rawKey);
    return this.source.has(rawKey);
  }
  set(key, value) {
    const rawKey = unwrap(key);
    const rawValue = unwrap(value);
    const had = this.source.has(rawKey);
    const previous = this.source.get(rawKey);
    if (Object.is(previous, rawValue) && had)
      return this;
    this.source.set(rawKey, rawValue);
    this.notifyKey(rawKey);
    this.iterate.notify();
    return this;
  }
  delete(key) {
    const rawKey = unwrap(key);
    if (!this.source.delete(rawKey))
      return false;
    this.notifyKey(rawKey);
    this.iterate.notify();
    return true;
  }
  clear() {
    if (!this.source.size)
      return;
    const keys = [...this.source.keys()];
    this.source.clear();
    for (const key of keys)
      this.notifyKey(key);
    this.iterate.notify();
  }
  keysIterator() {
    track(this.iterate);
    return this.source.keys();
  }
  valuesIterator() {
    track(this.iterate);
    const iterator = this.source.values();
    return {
      next: () => {
        const step = iterator.next();
        return step.done ? step : { done: false, value: wrap(step.value) };
      },
      [Symbol.iterator]() {
        return this;
      }
    };
  }
  entriesIterator() {
    track(this.iterate);
    const iterator = this.source.entries();
    return {
      next: () => {
        const step = iterator.next();
        return step.done ? step : { done: false, value: [step.value[0], wrap(step.value[1])] };
      },
      [Symbol.iterator]() {
        return this;
      }
    };
  }
  keys() {
    return this.keysIterator();
  }
  values() {
    return this.valuesIterator();
  }
  entries() {
    return this.entriesIterator();
  }
  [Symbol.iterator]() {
    return this.entriesIterator();
  }
  forEach(callback, thisArg) {
    track(this.iterate);
    this.source.forEach((value, key) => callback.call(thisArg, wrap(value), key, this));
  }
}
class SetImpl {
  source;
  keyDeps = /* @__PURE__ */ new Map();
  iterate = createDependency();
  constructor(source) {
    this.source = source;
  }
  key(key) {
    let dep = this.keyDeps.get(key);
    if (!dep)
      this.keyDeps.set(key, dep = createDependency());
    return dep;
  }
  readKey(key) {
    if (isTracking())
      this.key(key).track();
  }
  notifyKey(key) {
    const dep = this.keyDeps.get(key);
    if (!dep)
      return;
    dep.notify();
    if (dep.empty)
      this.keyDeps.delete(key);
  }
  get size() {
    track(this.iterate);
    return this.source.size;
  }
  has(value) {
    const raw = unwrap(value);
    this.readKey(raw);
    return this.source.has(raw);
  }
  add(value) {
    const raw = unwrap(value);
    if (this.source.has(raw))
      return this;
    this.source.add(raw);
    this.notifyKey(raw);
    this.iterate.notify();
    return this;
  }
  delete(value) {
    const raw = unwrap(value);
    if (!this.source.delete(raw))
      return false;
    this.notifyKey(raw);
    this.iterate.notify();
    return true;
  }
  clear() {
    if (!this.source.size)
      return;
    const values = [...this.source.keys()];
    this.source.clear();
    for (const value of values)
      this.notifyKey(value);
    this.iterate.notify();
  }
  values() {
    track(this.iterate);
    const iterator = this.source.values();
    return {
      next: () => {
        const step = iterator.next();
        return step.done ? step : { done: false, value: wrap(step.value) };
      },
      [Symbol.iterator]() {
        return this;
      }
    };
  }
  keys() {
    return this.values();
  }
  entries() {
    track(this.iterate);
    const iterator = this.source.values();
    return {
      next: () => {
        const step = iterator.next();
        return step.done ? step : { done: false, value: [wrap(step.value), wrap(step.value)] };
      },
      [Symbol.iterator]() {
        return this;
      }
    };
  }
  [Symbol.iterator]() {
    return this.values();
  }
  forEach(callback, thisArg) {
    track(this.iterate);
    this.source.forEach((value) => {
      const wrapped = wrap(value);
      callback.call(thisArg, wrapped, wrapped, this);
    });
  }
}
function reactiveMap(source = /* @__PURE__ */ new Map()) {
  const existing = wrappers.get(source);
  if (existing)
    return existing;
  const wrapper = new MapImpl(source);
  wrappers.set(source, wrapper);
  return wrapper;
}
function reactiveSet(source = /* @__PURE__ */ new Set()) {
  const existing = wrappers.get(source);
  if (existing)
    return existing;
  const wrapper = new SetImpl(source);
  wrappers.set(source, wrapper);
  return wrapper;
}
export {
  reactiveMap,
  reactiveSet
};
