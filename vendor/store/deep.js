import { Dependency, createDependency, isTracking, untrack } from "bingox";
const proxies = /* @__PURE__ */ new WeakMap();
const proxyTargets = /* @__PURE__ */ new WeakMap();
const readonlyProxies = /* @__PURE__ */ new WeakMap();
const readonlyTargets = /* @__PURE__ */ new WeakMap();
const RAW = /* @__PURE__ */ Symbol();
function toRaw(value) {
  let current = value;
  while (current && (typeof current === "object" || typeof current === "function")) {
    const target = proxyTargets.get(current) ?? readonlyTargets.get(current);
    if (!target || target === current)
      break;
    current = target;
  }
  return current;
}
function raw(value) {
  return toRaw(value);
}
function proxyable(value) {
  const proto = Object.getPrototypeOf(value);
  return proto === null || proto === Object.prototype || Array.isArray(value);
}
const mutators = /* @__PURE__ */ new Map();
for (const method of [
  Array.prototype.push,
  Array.prototype.pop,
  Array.prototype.shift,
  Array.prototype.unshift,
  Array.prototype.splice
]) {
  mutators.set(method, function(...args) {
    return untrack(() => Reflect.apply(method, this, args));
  });
}
function indexFrom(key, min, max) {
  if (typeof key !== "string")
    return false;
  const n = Number(key);
  return Number.isInteger(n) && n >= min && n < max && String(n) === key;
}
class Entry extends Dependency {
  // Set before publishing the entry in a table.
  first = void 0;
  key;
  get(key) {
    return this.key === key ? this : void 0;
  }
}
class Fields extends Entry {
  values;
  present;
  shape;
  budget = 32;
  // Unbounded, changing queries (even for missing properties) must not grow the maps forever.
  watch(kind, key) {
    let map = this[kind];
    if (!map) {
      const entry = kind === "values" ? this : new Entry();
      entry.key = key;
      this[kind] = entry;
      entry.track();
      return;
    }
    if (map instanceof Entry) {
      if (map.key === key || map.empty) {
        map.key = key;
        map.track();
        return;
      }
      const first = map;
      this[kind] = map = /* @__PURE__ */ new Map();
      map.set(first.key, first);
    }
    let dep = map.get(key);
    if (!dep) {
      if (--this.budget === 0) {
        for (const fields of [this.values, this.present]) {
          if (!(fields instanceof Map))
            continue;
          for (const [name, slot] of fields)
            if (slot.empty)
              fields.delete(name);
        }
        this.budget = Math.max(32, this.size);
      }
      map.set(key, dep = createDependency());
    }
    dep.track();
  }
  get size() {
    return (this.values instanceof Entry ? 1 : this.values?.size ?? 0) + (this.present instanceof Entry ? 1 : this.present?.size ?? 0);
  }
  forget(key) {
    if (!(this.values instanceof Map && this.values.has(key)) && !(this.present instanceof Map && this.present.has(key)))
      return;
    if (!this.deleted) {
      this.deleted = [];
      queueMicrotask(() => {
        for (const deleted of this.deleted) {
          if (this.values instanceof Map && this.values.get(deleted)?.empty)
            this.values.delete(deleted);
          if (this.present instanceof Map && this.present.get(deleted)?.empty)
            this.present.delete(deleted);
        }
        this.deleted = void 0;
      });
    }
    this.deleted.push(key);
  }
}
class Handler extends Dependency {
  // Reserve cache slots as part of the handler's initial shape. One class instance
  // owns the primary subscription and its most recently wrapped child.
  first = void 0;
  field;
  child;
  wrapped;
  watchOther(key) {
    if (this.empty && !this.fields?.values?.get(key)) {
      if (this.child)
        this.child = this.wrapped = void 0;
      this.field = key;
      this.track();
    } else {
      const fields = this.fields ??= new Fields();
      fields.watch("values", key);
    }
  }
  trigger(key) {
    if (this.field === key) {
      if (this.child)
        this.child = this.wrapped = void 0;
      this.notify();
    } else
      this.fields?.values?.get(key)?.notify();
  }
  get(target, key, receiver) {
    if (key === RAW)
      return receiver === proxies.get(target) ? target : receiver === proxies ? this : void 0;
    const value = Reflect.get(target, key, receiver);
    if (this.child && this.field === key && this.child === value && Object.isExtensible(target)) {
      this.track();
      return this.wrapped;
    }
    if (typeof value === "function" && Array.isArray(target) && mutators.has(value) && !Object.hasOwn(target, key))
      return mutators.get(value);
    if (this.field === key)
      this.track();
    else if (isTracking()) {
      if (this.field === void 0) {
        this.field = key;
        this.track();
      } else
        this.watchOther(key);
    }
    if (value === null || typeof value !== "object")
      return value;
    const desc = Object.getOwnPropertyDescriptor(target, key);
    if (desc?.writable === false && !desc.configurable)
      return value;
    const wrapped = reactive(value);
    if (this.field === key && desc?.configurable && desc.writable !== void 0) {
      this.child = value;
      this.wrapped = wrapped;
    }
    return wrapped;
  }
  defineProperty(target, key, desc) {
    if (this.field === key)
      this.child = this.wrapped = void 0;
    return Reflect.defineProperty(target, key, desc);
  }
  has(target, key) {
    if (key === RAW)
      return true;
    if (isTracking()) {
      const fields = this.fields ??= new Fields();
      fields.watch("present", key);
    }
    return Reflect.has(target, key);
  }
  ownKeys(target) {
    if (isTracking()) {
      const fields = this.fields ??= new Fields();
      (fields.shape ??= createDependency()).track();
    }
    return Reflect.ownKeys(target);
  }
  set(target, key, input, receiver) {
    const value = input !== null && typeof input === "object" ? raw(input) : input;
    if (receiver !== proxies.get(target))
      return Reflect.set(target, key, value, receiver);
    const desc = Object.getOwnPropertyDescriptor(target, key);
    if (desc?.writable && key !== "length") {
      const old = desc.value;
      if (Object.is(old !== null && typeof old === "object" ? raw(old) : old, value))
        return true;
      if (!Reflect.set(target, key, value))
        return false;
      this.trigger(key);
      return true;
    }
    return this.writeOther(target, key, value, receiver, desc);
  }
  writeOther(target, key, value, receiver, desc) {
    const length = Array.isArray(target) ? target.length : -1;
    const ok = Reflect.set(target, key, value, receiver);
    if (length >= 0) {
      const next = target.length;
      if (next !== length) {
        this.trigger("length");
        if (next < length)
          this.truncate(next, length);
      }
      if (key === "length")
        return ok;
    }
    if (!ok)
      return false;
    const added = !desc && Object.hasOwn(target, key);
    const old = desc?.value;
    if (added || desc?.set || !Object.is(old !== null && typeof old === "object" ? raw(old) : old, value))
      this.trigger(key);
    if (added) {
      this.fields?.present?.get(key)?.notify();
      this.fields?.shape?.notify();
    }
    return true;
  }
  deleteProperty(target, key) {
    const had = Object.hasOwn(target, key);
    if (!Reflect.deleteProperty(target, key))
      return false;
    if (had) {
      this.trigger(key);
      const fields = this.fields;
      fields?.present?.get(key)?.notify();
      fields?.shape?.notify();
      fields?.forget(key);
    }
    return true;
  }
  truncate(length, oldLength) {
    if (this.field !== void 0 && indexFrom(this.field, length, oldLength))
      this.trigger(this.field);
    const fields = this.fields;
    if (!fields)
      return;
    fields.shape?.notify();
    if (oldLength - length < fields.size) {
      for (let i = length; i < oldLength; i++) {
        const key = String(i);
        fields.values?.get(key)?.notify();
        fields.present?.get(key)?.notify();
        fields.forget(key);
      }
      return;
    }
    for (const map of [fields.values, fields.present]) {
      if (!map)
        continue;
      if (map instanceof Entry) {
        if (indexFrom(map.key, length, oldLength))
          map.notify();
        continue;
      }
      for (const [key, dep] of map) {
        if (indexFrom(key, length, oldLength)) {
          dep.notify();
          fields.forget(key);
        }
      }
    }
  }
}
function reactive(value) {
  return proxies.get(value) ?? wrap(value);
}
function wrap(value) {
  if (raw(value) !== value)
    return value;
  if (!proxyable(value))
    return value;
  const proxy = new Proxy(value, new Handler());
  proxies.set(value, proxy);
  proxyTargets.set(proxy, value);
  return proxy;
}
function handlerOf(value) {
  if (!value || typeof value !== "object" || raw(value) === value)
    return;
  const handler = Reflect.get(value, RAW, proxies);
  if (handler instanceof Handler)
    return handler;
}
class ReadonlyHandler {
  get(target, key, receiver) {
    if (key === RAW)
      return receiver === readonlyProxies.get(target) ? target : void 0;
    const value = Reflect.get(target, key, receiver);
    if (value === null || typeof value !== "object")
      return value;
    const desc = Object.getOwnPropertyDescriptor(target, key);
    if (desc && !desc.configurable && (desc.writable === false && "value" in desc || "get" in desc && !desc.get))
      return value;
    return readonly(value);
  }
  set(target, key, value) {
    const desc = Object.getOwnPropertyDescriptor(target, key);
    if (desc && !desc.configurable && (desc.writable === false && !Object.is(desc.value, value) || "set" in desc && !desc.set))
      return false;
    return true;
  }
  defineProperty(target, key, desc) {
    const current = Object.getOwnPropertyDescriptor(target, key);
    if (current && !current.configurable) {
      if (desc.configurable || desc.enumerable !== current.enumerable)
        return false;
      if ("get" in desc && desc.get !== current.get)
        return false;
      if ("set" in desc && desc.set !== current.set)
        return false;
      if ("value" in desc && !current.writable && !Object.is(desc.value, current.value))
        return false;
      if ("writable" in desc && current.writable !== desc.writable)
        return false;
    }
    return true;
  }
  deleteProperty(target, key) {
    return Object.getOwnPropertyDescriptor(target, key)?.configurable !== false;
  }
}
function readonly(value) {
  if (value && typeof value === "object" && readonlyTargets.has(value))
    return value;
  const source = toRaw(value);
  const target = proxies.get(source) === value ? value : source;
  if (!target || typeof target !== "object" || !proxyable(target))
    return value;
  const existing = readonlyProxies.get(target);
  if (existing)
    return existing;
  const proxy = new Proxy(target, new ReadonlyHandler());
  readonlyProxies.set(target, proxy);
  readonlyTargets.set(proxy, target);
  return proxy;
}
export {
  Handler,
  RAW,
  handlerOf,
  reactive,
  readonly,
  toRaw
};
