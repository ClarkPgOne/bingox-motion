import { createDependency, signal } from "bingox";
import { reactive } from "./deep.js";
import { reactive as reactive2, readonly, toRaw } from "./deep.js";
function createStore(initial) {
  const state = {};
  const fields = /* @__PURE__ */ new Map();
  const defaults = { ...initial };
  for (const key of Object.keys(defaults)) {
    const field = signal(defaults[key]);
    fields.set(key, field);
    Object.defineProperty(state, key, { enumerable: true, get: () => field.value });
  }
  function patch(values) {
    const updates = Object.keys(values).map((key) => {
      const field = fields.get(key);
      if (!field)
        throw new Error("BingoX store: unknown field " + String(key));
      return [field, values[key]];
    });
    for (const [field, value] of updates)
      field.value = value;
  }
  return { state: Object.freeze(state), patch, reset: () => patch(defaults) };
}
function deepSignal(initial) {
  const wrap = (value) => value !== null && typeof value === "object" ? reactive(value) : value;
  const state = signal(wrap(initial));
  return {
    get value() {
      return state.value;
    },
    set value(next) {
      state.value = wrap(next);
    }
  };
}
class MutableRecord {
  data;
  dep = createDependency();
  constructor(data) {
    this.data = data;
  }
  get value() {
    this.dep.track();
    return this.data;
  }
  mutate(write) {
    try {
      write(this.data);
    } finally {
      this.dep.notify();
    }
  }
}
function mutable(data) {
  return new MutableRecord(data);
}
import { reactiveMap, reactiveSet } from "./collections.js";
export {
  createStore,
  deepSignal,
  mutable,
  reactive2 as reactive,
  reactiveMap,
  reactiveSet,
  readonly,
  toRaw
};
