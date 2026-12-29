// packages/router/dist/index.js
import { component, onCleanup, signal, untrack } from "bingox";

// packages/router/dist/match.js
function route(component2, load, options) {
  return {
    component: component2,
    load,
    preload: options?.preload,
    error: options?.error,
    cache: options?.cache
  };
}
function layout(shell, children, load, options) {
  return {
    layout: shell,
    children,
    load,
    preload: options?.preload,
    error: options?.error,
    cache: options?.cache
  };
}
function localURL(url) {
  if (!url.startsWith("/") || url.startsWith("//") || /[\\#\t\r\n]/.test(url)) {
    throw new Error("BingoX router: expected a path starting with / and no origin or fragment");
  }
  const { pathname, search } = new URL(url, "https://bingo.invalid");
  if (pathname.startsWith("//"))
    throw new Error("BingoX router: invalid path");
  return pathname + search;
}
var partsOf = (path) => path === "/" ? [] : path.slice(1).split("/");
function isLayoutDefinition(value) {
  return typeof value === "object" && value !== null && "layout" in value;
}
function isRouteDefinition(value) {
  return typeof value === "object" && value !== null && "component" in value;
}
function capture(parts, segments) {
  const params = /* @__PURE__ */ Object.create(null);
  for (const [i, part] of parts.entries()) {
    if (part.startsWith(":")) {
      if (!segments[i])
        return;
      try {
        params[part.slice(1)] = decodeURIComponent(segments[i]);
      } catch {
        return;
      }
    } else if (part !== segments[i])
      return;
  }
  return params;
}
function createMatcher(routes) {
  const pages = /* @__PURE__ */ new Map();
  const dynamic = [];
  const fallback = [];
  const ancestors = /* @__PURE__ */ new Set();
  function visit(table, parent, layouts) {
    if (!table || typeof table !== "object" || ancestors.has(table))
      throw new Error("BingoX router: invalid or circular route tree");
    ancestors.add(table);
    const entries = Object.entries(table);
    if (layouts.length)
      entries.sort(([a], [b]) => Number(a.includes(":")) - Number(b.includes(":")));
    for (const [key, value] of entries) {
      if (key !== "*" && (!layouts.length && !key.startsWith("/") || key.includes("//") || /[?#\\]/.test(key)))
        throw new Error("BingoX router: invalid route pattern " + key);
      const child = key.replace(/^\//, "");
      const path = child ? parent + "/" + child : parent || "/";
      if (path.includes(":")) {
        const names = partsOf(path).filter((part) => part.startsWith(":"));
        if (names.includes(":"))
          throw new Error("BingoX router: unnamed route parameter in " + path);
        if (new Set(names).size !== names.length)
          throw new Error("BingoX router: duplicate route parameter in " + path);
      }
      const page = typeof value === "function" ? value : isRouteDefinition(value) ? value.component : null;
      if (typeof page === "function") {
        if (key === "*") {
          fallback.push({
            pattern: parent ? parent + "/*" : "*",
            parts: partsOf(parent || "/"),
            layouts,
            page,
            load: isRouteDefinition(value) ? value.load : void 0,
            preload: isRouteDefinition(value) ? value.preload : void 0,
            error: isRouteDefinition(value) ? value.error : void 0,
            cache: isRouteDefinition(value) ? value.cache : void 0
          });
          continue;
        }
        if (pages.has(path))
          throw new Error("BingoX router: duplicate route " + path);
        const record = {
          pattern: path,
          parts: partsOf(path),
          layouts,
          page,
          load: isRouteDefinition(value) ? value.load : void 0,
          preload: isRouteDefinition(value) ? value.preload : void 0,
          error: isRouteDefinition(value) ? value.error : void 0,
          cache: isRouteDefinition(value) ? value.cache : void 0
        };
        pages.set(path, record);
        if (record.parts.some((p) => p.startsWith(":")))
          dynamic.push(record);
      } else {
        if (key === "*" || !isLayoutDefinition(value) || typeof value.layout !== "function")
          throw new Error("BingoX router: expected a page or layout for " + path);
        const prefix = path.replace(/\/$/, "");
        visit(value.children, prefix, [
          ...layouts,
          {
            layout: value.layout,
            load: value.load,
            preload: value.preload,
            error: value.error,
            cache: value.cache,
            pattern: prefix || "/",
            depth: partsOf(prefix || "/").length
          }
        ]);
      }
    }
    ancestors.delete(table);
  }
  visit(routes, "", []);
  fallback.sort((a, b) => b.parts.length - a.parts.length || b.layouts.length - a.layouts.length);
  return function resolve(url) {
    const [path, ...search] = url.split("?");
    const query = new URLSearchParams(search.join("?"));
    const segments = partsOf(path);
    const result = (record, params = {}) => ({
      url,
      path,
      pattern: record?.pattern ?? null,
      params,
      query,
      page: record?.page,
      load: record?.load,
      preload: record?.preload,
      error: record?.error,
      cache: record?.cache,
      layouts: record?.layouts.map(({ pattern, layout: layout2, load, preload, error, cache, depth }) => ({
        pattern,
        layout: layout2,
        load,
        preload,
        error,
        cache,
        path: "/" + segments.slice(0, depth).join("/")
      })) ?? []
    });
    const exact = pages.get(path);
    if (exact && !exact.parts.some((p) => p.startsWith(":")))
      return result(exact);
    for (const record of dynamic) {
      if (segments.length !== record.parts.length)
        continue;
      const params = capture(record.parts, segments);
      if (params)
        return result(record, params);
    }
    for (const record of fallback) {
      if (segments.length < record.parts.length)
        continue;
      const params = capture(record.parts, segments);
      if (params)
        return result(record, params);
    }
    return result();
  };
}
function matchRoute(routes, url) {
  return createMatcher(routes)(localURL(url));
}

// packages/router/dist/data.js
var MAX_LOADER_PAYLOAD = 64 * 1024;
var SCRIPT_ATTRIBUTE = "data-bingox-loader";
function assertPayload(value) {
  if (!value || typeof value !== "object")
    throw new TypeError("BingoX router: invalid loader payload");
  const payload = value;
  if (payload.version !== 1 || typeof payload.url !== "string" || !Array.isArray(payload.layouts))
    throw new TypeError("BingoX router: invalid loader payload");
  localURL(payload.url);
}
function serializeLoaderPayload(payload) {
  assertPayload(payload);
  const json = JSON.stringify(payload);
  if (!json || json.length > MAX_LOADER_PAYLOAD)
    throw new RangeError("BingoX router: loader payload exceeds 64 KiB");
  const safe = json.replace(/[<>&\u2028\u2029]/g, (char) => {
    const code = char.charCodeAt(0).toString(16).padStart(4, "0");
    return "\\u" + code;
  });
  if (safe.length > MAX_LOADER_PAYLOAD)
    throw new RangeError("BingoX router: loader payload exceeds 64 KiB");
  return safe;
}
function parseLoaderPayload(source) {
  if (typeof source !== "string" || source.length > MAX_LOADER_PAYLOAD)
    throw new RangeError("BingoX router: loader payload exceeds 64 KiB");
  let value;
  try {
    value = JSON.parse(source);
  } catch {
    throw new TypeError("BingoX router: invalid loader payload JSON");
  }
  assertPayload(value);
  return value;
}
function loaderPayloadScript(payload, id = "default") {
  if (!/^[A-Za-z0-9_.:-]+$/.test(id))
    throw new TypeError("BingoX router: invalid loader payload id");
  const body = serializeLoaderPayload(payload);
  return `<script type="application/json" ${SCRIPT_ATTRIBUTE}="${id}">${body}<\/script>`;
}
function readLoaderPayload(root = document, id = "default") {
  for (const node of root.querySelectorAll('script[type="application/json"]')) {
    if (node.getAttribute(SCRIPT_ATTRIBUTE) === id)
      return parseLoaderPayload(node.textContent ?? "");
  }
  return void 0;
}
function awaitResult(value, signal2) {
  if (!signal2)
    return Promise.resolve(value);
  signal2.throwIfAborted();
  return new Promise((resolve, reject) => {
    let settled = false;
    const stop = () => {
      settled = true;
      reject(signal2.reason ?? new DOMException("Aborted", "AbortError"));
    };
    signal2.addEventListener("abort", stop, { once: true });
    Promise.resolve(value).then((result) => {
      if (!settled)
        resolve(result);
    }, (error) => {
      if (!settled)
        reject(error);
    }).finally(() => signal2.removeEventListener("abort", stop));
  });
}
async function loadRouteData(routes, url, signal2) {
  const canonical = localURL(url);
  const match = createMatcher(routes)(canonical);
  const layouts = [];
  const parents = [];
  const requestSignal = signal2 ?? new AbortController().signal;
  let parent;
  for (const entry of match.layouts) {
    requestSignal.throwIfAborted();
    const loader = entry.load;
    if (!loader) {
      layouts.push(void 0);
      continue;
    }
    const context = {
      params: match.params,
      query: match.query,
      signal: requestSignal,
      parent,
      parents: parents.slice()
    };
    parent = await awaitResult(loader(context), requestSignal);
    layouts.push(parent);
    parents.push(parent);
  }
  let data;
  if (match.load) {
    requestSignal.throwIfAborted();
    const context = {
      params: match.params,
      query: match.query,
      signal: requestSignal,
      parent,
      parents: parents.slice()
    };
    data = await awaitResult(match.load(context), requestSignal);
  }
  return { version: 1, url: canonical, layouts, data };
}

// packages/router/dist/cache.js
var finiteDuration = (value, fallback, name) => {
  const result = value ?? fallback;
  if (!Number.isFinite(result) || result < 0)
    throw new Error(`BingoX cache: invalid ${name}`);
  return result;
};
var finiteEntries = (value) => {
  const result = value ?? Number.POSITIVE_INFINITY;
  if (result !== Number.POSITIVE_INFINITY && (!Number.isSafeInteger(result) || result < 0))
    throw new Error("BingoX cache: invalid maxEntries");
  return result;
};
function createRouteCache(options = {}) {
  const now = options.now ?? Date.now;
  const defaultMaxAge = finiteDuration(options.maxAge, 3e4, "maxAge");
  const defaultStale = finiteDuration(options.staleWhileRevalidate, 6e4, "staleWhileRevalidate");
  const maxEntries = finiteEntries(options.maxEntries);
  const entries = /* @__PURE__ */ new Map();
  const emit = (event) => {
    try {
      options.onEvent?.(event);
    } catch {
    }
  };
  const touch = (key, entry) => {
    if (entries.get(key) === entry) {
      entries.delete(key);
      entries.set(key, entry);
    }
  };
  const trim = () => {
    while (entries.size > maxEntries) {
      const first = entries.entries().next().value;
      if (!first)
        return;
      const [key, entry] = first;
      entry.generation++;
      entries.delete(key);
      emit({ type: "evict", key });
    }
  };
  const durations = (read2) => ({
    maxAge: finiteDuration(read2?.maxAge, defaultMaxAge, "maxAge"),
    stale: finiteDuration(read2?.staleWhileRevalidate, defaultStale, "staleWhileRevalidate")
  });
  const start = (key, load, entry, maxAge, stale) => {
    if (entry.pending)
      return entry.pending;
    const generation = entry.generation;
    const request = Promise.resolve().then(load).then((value) => {
      if (entries.get(key) === entry && entry.generation === generation) {
        const expires = now() + maxAge;
        entry.value = value;
        entry.hasValue = true;
        entry.expires = expires;
        entry.staleUntil = expires + stale;
        entry.pending = void 0;
        touch(key, entry);
        emit({ type: "set", key });
      }
      return value;
    }).catch((error) => {
      if (entries.get(key) === entry && entry.generation === generation) {
        entry.pending = void 0;
        if (!entry.hasValue)
          entries.delete(key);
        else {
          const current = now();
          entry.expires = current;
          entry.staleUntil = current + stale;
        }
        emit({ type: "error", key, error });
      }
      if (entry.hasValue)
        return entry.value;
      throw error;
    });
    entry.pending = request;
    return request;
  };
  function read(key, load, readOptions, force) {
    const { maxAge, stale } = durations(readOptions);
    const current = now();
    let entry = entries.get(key);
    if (!entry) {
      entry = { hasValue: false, expires: 0, staleUntil: 0, generation: 0 };
      entries.set(key, entry);
      emit(force ? { type: "revalidate", key } : { type: "miss", key });
      trim();
    } else {
      touch(key, entry);
      if (force)
        emit({ type: "revalidate", key });
    }
    if (!force && entry.hasValue && current < entry.expires) {
      emit({ type: "hit", key });
      return Promise.resolve(entry.value);
    }
    if (!force && entry.hasValue && current < entry.staleUntil) {
      emit({ type: "stale", key });
      void start(key, load, entry, maxAge, stale);
      return Promise.resolve(entry.value);
    }
    return start(key, load, entry, maxAge, stale);
  }
  return {
    get: (key, load, readOptions) => read(key, load, readOptions, false),
    revalidate: (key, load, readOptions) => read(key, load, readOptions, true),
    peek: (key) => {
      const entry = entries.get(key);
      if (!entry?.hasValue)
        return void 0;
      touch(key, entry);
      emit({ type: "hit", key });
      return entry.value;
    },
    has: (key) => {
      const entry = entries.get(key);
      if (!entry?.hasValue)
        return false;
      touch(key, entry);
      return true;
    },
    invalidate: (key) => {
      const entry = entries.get(key);
      if (entry)
        entry.generation++;
      entries.delete(key);
      emit({ type: "invalidate", key });
    },
    clear: () => {
      for (const entry of entries.values())
        entry.generation++;
      if (entries.size)
        emit({ type: "clear" });
      entries.clear();
    },
    get size() {
      return entries.size;
    }
  };
}

// packages/router/dist/index.js
function publish(outlet, match, editQuery = false, depth = 0) {
  const shell = match.layouts[depth];
  const old = outlet.value;
  if (!shell) {
    if (editQuery && old && !("shell" in old)) {
      old.query.value = match.query;
      old.data.value = match.data;
    } else
      outlet.value = {
        page: match.page,
        params: match.params,
        query: signal(match.query),
        data: signal(match.data)
      };
    return;
  }
  if (old && "shell" in old && old.shell.layout === shell.layout && old.shell.path === shell.path && old.shell.pattern === shell.pattern) {
    publish(old.child, match, editQuery, depth + 1);
    old.props.value = match;
    old.shell = shell;
    old.data.value = shell.data;
    return;
  }
  const child = signal(null);
  publish(child, match, false, depth + 1);
  outlet.value = { shell, props: signal(match), data: signal(shell.data), child };
}
function render(outlet, active) {
  return () => {
    if (active && !untrack(active))
      return null;
    const slot = outlet.value;
    if (!slot)
      return null;
    if ("shell" in slot) {
      return component(slot.shell.layout, {
        get params() {
          return slot.props.value.params;
        },
        get query() {
          return slot.props.value.query;
        },
        get data() {
          return slot.data.value;
        },
        children: render(slot.child, () => outlet.value === slot && (!active || active()))
      });
    }
    const { page, params, query } = slot;
    return page ? component(page, {
      params,
      get query() {
        return query.value;
      },
      get data() {
        return slot.data.value;
      }
    }) : null;
  };
}
function isPromise(value) {
  return value != null && typeof value.then === "function";
}
function isThenable(value) {
  return value != null && typeof value.then === "function";
}
var cancelledLoad = /* @__PURE__ */ Symbol("bingo-router-load-cancelled");
function waitForLoad(result, abort) {
  let cancel;
  const cancelled = new Promise((resolve) => {
    cancel = () => resolve(cancelledLoad);
    abort.addEventListener("abort", cancel, { once: true });
    if (abort.aborted)
      cancel();
  });
  return Promise.race([Promise.resolve(result), cancelled]).finally(() => abort.removeEventListener("abort", cancel));
}
function cacheKey(policy, match, context, layout2) {
  const supplied = typeof policy.key === "function" ? policy.key(context) : policy.key;
  if (supplied !== void 0) {
    if (typeof supplied !== "string")
      throw new TypeError("BingoX router: cache key must be a string");
    return supplied;
  }
  return "route:" + (layout2 === null ? "page" : "layout:" + layout2) + ":" + match.url;
}
function cachedLoad(cache, policy, match, context, layout2, loader) {
  const key = cacheKey(policy, match, context, layout2);
  return cache.get(key, () => Promise.resolve(loader(context)).then((value) => {
    context.signal.throwIfAborted();
    return value;
  }), {
    maxAge: policy.maxAge,
    staleWhileRevalidate: policy.staleWhileRevalidate
  });
}
function loadMatch(match, abort, active, cache) {
  const steps = [];
  for (let i = 0; i < match.layouts.length; i++) {
    const loader = match.layouts[i].load;
    if (loader)
      steps.push({ loader, layout: i, cache: match.layouts[i].cache });
  }
  if (match.load)
    steps.push({ loader: match.load, layout: null, cache: match.cache });
  if (!steps.length)
    return match;
  const layouts = match.layouts.map((entry) => ({ ...entry }));
  const begin = { ...match, layouts };
  const walk = (index, current, parents) => {
    if (!active())
      return cancelledLoad;
    const step = steps[index];
    if (!step)
      return current;
    const context = {
      params: current.params,
      query: current.query,
      signal: abort,
      parent: parents.length ? parents[parents.length - 1] : void 0,
      parents: parents.slice()
    };
    const value = cache && step.cache ? cachedLoad(cache, step.cache, match, context, step.layout, step.loader) : step.loader(context);
    const next = (result) => {
      if (result === cancelledLoad || !active())
        return cancelledLoad;
      const nextMatch = { ...current };
      if (step.layout === null)
        nextMatch.data = result;
      else
        nextMatch.layouts[step.layout].data = result;
      return walk(index + 1, nextMatch, [...parents, result]);
    };
    return isThenable(value) ? waitForLoad(value, abort).then(next) : next(value);
  };
  return walk(0, begin, []);
}
function fromLoaderPayload(match, payload) {
  if (payload.url !== match.url || payload.layouts.length !== match.layouts.length)
    return;
  return {
    ...match,
    data: payload.data,
    layouts: match.layouts.map((entry, index) => ({ ...entry, data: payload.layouts[index] }))
  };
}
function waitForGuard(result, abort) {
  let cancel;
  const cancelled = new Promise((resolve) => {
    cancel = () => resolve(false);
    abort.addEventListener("abort", cancel, { once: true });
    if (abort.aborted)
      cancel();
  });
  return Promise.race([result, cancelled]).finally(() => abort.removeEventListener("abort", cancel));
}
function createRouter(routes, options = {}) {
  const { mode = "hash", base = "/", beforeEach, loaderData, errorView, cache } = options;
  const restoreSetting = options.restoreState;
  const restoreScroll = restoreSetting === true || !!(restoreSetting && typeof restoreSetting === "object" && restoreSetting.scroll === true);
  const restoreFocus = restoreSetting === true || !!(restoreSetting && typeof restoreSetting === "object" && restoreSetting.focus === true);
  const restoreNavigation = restoreScroll || restoreFocus;
  const intentPrefetch = options.prefetch;
  let hydrationData = typeof loaderData === "string" ? parseLoaderPayload(loaderData) : loaderData;
  let hydrationAttempted = false;
  if (mode !== "hash" && mode !== "history")
    throw new Error("BingoX router: unknown mode");
  if (base.includes("?") || mode === "hash" && base !== "/") {
    throw new Error("BingoX router: base requires a history path without a query");
  }
  const resolve = createMatcher(routes);
  const prefix = localURL(base).replace(/\/+$/, "");
  const event = mode === "hash" ? "hashchange" : "popstate";
  const current = signal(null);
  const outlet = signal(null);
  const pending = signal(false);
  const error = signal(null);
  const data = signal(void 0);
  const dataPending = signal(false);
  const dataError = signal(null);
  const routeFailure = signal(null);
  let latest;
  let running;
  let externalPending = null;
  let provisional = false;
  let hashWrite;
  let sequence = 0;
  let evaluating = false;
  let disposed = false;
  const preloads = /* @__PURE__ */ new Map();
  const navigationStateKey = "__bxNav";
  function captureNavigationState() {
    if (!restoreNavigation)
      return;
    const active = document.activeElement;
    const focus = restoreFocus && active instanceof HTMLElement ? (() => {
      const id = active.id || void 0;
      const name = active.getAttribute("name") || void 0;
      if (!id && !name)
        return void 0;
      const control = active;
      const start2 = typeof control.selectionStart === "number" ? control.selectionStart : void 0;
      const end = typeof control.selectionEnd === "number" ? control.selectionEnd : void 0;
      return { id, name, start: start2, end };
    })() : void 0;
    const scroll = restoreScroll ? { x: window.scrollX, y: window.scrollY } : void 0;
    const previous = history.state;
    const base2 = previous && typeof previous === "object" && !Array.isArray(previous) ? previous : {};
    try {
      history.replaceState({ ...base2, [navigationStateKey]: { scroll, focus } }, "", location.href);
    } catch {
    }
  }
  function restoreNavigationState(state) {
    if (!restoreNavigation || !state || typeof state !== "object")
      return;
    const snapshot = state[navigationStateKey];
    if (!snapshot)
      return;
    if (restoreScroll && snapshot.scroll) {
      window.scrollTo(snapshot.scroll.x, snapshot.scroll.y);
    }
    if (!restoreFocus || !snapshot.focus)
      return;
    const { id, name, start: start2, end } = snapshot.focus;
    const candidate = id && document.getElementById(id) || name && document.getElementsByName(name)[0];
    if (!candidate || typeof candidate.focus !== "function")
      return;
    candidate.focus({ preventScroll: true });
    const control = candidate;
    if (typeof start2 === "number" && typeof end === "number" && typeof control.setSelectionRange === "function") {
      try {
        control.setSelectionRange(start2, end);
      } catch {
      }
    }
  }
  function failureView(match) {
    if (match.error)
      return match.error;
    for (let index = match.layouts.length - 1; index >= 0; index--) {
      if (match.layouts[index].error)
        return match.layouts[index].error;
    }
    return errorView;
  }
  function read() {
    let path;
    if (mode === "hash") {
      path = location.hash.slice(1) || "/";
    } else {
      const { pathname, search } = location;
      if (pathname !== prefix && !pathname.startsWith(prefix + "/"))
        return null;
      path = (pathname.slice(prefix.length) || "/") + search;
    }
    try {
      return localURL(path);
    } catch {
      return null;
    }
  }
  const link = (url) => (mode === "hash" ? "#" : prefix) + url;
  function write(url, replace) {
    if (replace)
      history.replaceState(history.state, "", link(url));
    else if (mode === "hash") {
      const before = location.href;
      location.hash = url;
      if (before !== location.href)
        hashWrite = location.href;
    } else
      history.pushState(null, "", link(url));
    window.dispatchEvent(new Event("bingox:location"));
  }
  const queryLink = (url) => link(url) + (mode === "history" ? location.hash : "");
  function restoreQuery(previous, requested = externalPending) {
    const actual = read();
    if (previous === null || actual !== requested && actual !== previous)
      return;
    try {
      if (actual !== previous)
        history.replaceState(history.state, "", queryLink(previous));
    } finally {
      window.dispatchEvent(new Event("bingox:location"));
    }
  }
  function guard(request, previous, abort, currentRequest) {
    if (!beforeEach)
      return request;
    const check = beforeEach;
    const seen = /* @__PURE__ */ new Set();
    const from = previous === null ? null : resolve(previous);
    function step(url) {
      if (seen.has(url) || seen.size >= 16)
        throw new Error("BingoX router: redirect loop");
      seen.add(url);
      const decide = (action) => {
        if (abort.aborted || action === false)
          return null;
        if (action === true || action === void 0)
          return url;
        if (typeof action !== "string")
          throw new Error("BingoX router: invalid guard decision");
        return step(localURL(action));
      };
      evaluating = true;
      let result;
      try {
        result = untrack(() => check(resolve(url), from, abort));
      } finally {
        evaluating = false;
      }
      return isPromise(result) ? waitForGuard(result, abort).then((action) => currentRequest() ? decide(action) : null) : decide(result);
    }
    return step(request);
  }
  function transition(request, replace, source) {
    const external = source !== "navigate";
    if (disposed)
      return false;
    const previous = untrack(() => current.value);
    if (!external && externalPending !== null && previous !== null) {
      if (provisional)
        restoreQuery(previous);
      else
        write(previous, true);
    }
    const old = running;
    const controller = new AbortController();
    const { signal: abort } = controller;
    running = controller;
    externalPending = external ? request : null;
    provisional = source === "query";
    old?.abort();
    if (abort.aborted)
      return false;
    if (restoreNavigation && source === "navigate" && !replace)
      captureNavigationState();
    pending.value = false;
    dataPending.value = false;
    error.value = null;
    dataError.value = null;
    routeFailure.value = null;
    function finish() {
      if (running === controller) {
        running = void 0;
        externalPending = null;
        provisional = false;
        pending.value = false;
        dataPending.value = false;
      }
    }
    const startURL = beforeEach ? read() : null;
    function currentRequest() {
      if (abort.aborted)
        return false;
      if (beforeEach && read() !== startURL) {
        finish();
        controller.abort();
        return false;
      }
      return true;
    }
    function rollback() {
      if (previous === null || !external)
        return;
      if (source === "query")
        restoreQuery(previous, request);
      else
        write(previous, true);
    }
    function failed(reason) {
      if (!currentRequest())
        return false;
      finish();
      error.value = reason;
      rollback();
      throw reason;
    }
    function apply(destination, loaded) {
      if (!currentRequest())
        return false;
      if (destination === null) {
        rollback();
      } else {
        if (loaded === cancelledLoad)
          return false;
        routeFailure.value = null;
        if (source === "query" && previous !== null) {
          if (replace)
            history.replaceState(history.state, "", queryLink(destination));
          else {
            if (read() !== previous)
              history.replaceState(history.state, "", queryLink(previous));
            if (destination !== previous)
              history.pushState(history.state, "", queryLink(destination));
          }
          window.dispatchEvent(new Event("bingox:location"));
        } else if (external ? destination !== request : destination !== previous || replace)
          write(destination, replace);
        if (destination !== previous) {
          const match = loaded;
          const editQuery = source === "query" && previous?.split("?")[0] === match.path;
          untrack(() => publish(outlet, match, editQuery));
          current.value = destination;
          data.value = match.data;
          if (source === "browser" && restoreNavigation) {
            queueMicrotask(() => {
              if (!disposed && current.value === destination)
                restoreNavigationState(history.state);
            });
          }
        }
      }
      finish();
      return destination !== null;
    }
    function accept(destination) {
      if (!currentRequest())
        return false;
      if (destination === null)
        return apply(destination, cancelledLoad);
      const match = resolve(destination);
      const handoff = source === "browser" && !hydrationAttempted ? hydrationData : void 0;
      if (source === "browser") {
        hydrationAttempted = true;
        hydrationData = void 0;
      }
      const payload = handoff ? fromLoaderPayload(match, handoff) : void 0;
      const reportFailure = (reason) => {
        const view = failureView(match);
        if (!view || !currentRequest())
          return;
        let failure;
        failure = {
          error: reason,
          match,
          view,
          retry: () => {
            if (disposed || routeFailure.value !== failure)
              return Promise.resolve(false);
            routeFailure.value = null;
            try {
              return Promise.resolve(start(match.url, true, "navigate"));
            } catch (retryError) {
              return Promise.reject(retryError);
            }
          }
        };
        routeFailure.value = failure;
      };
      let loaded;
      try {
        loaded = payload ?? loadMatch(match, abort, currentRequest, cache);
      } catch (reason) {
        if (currentRequest()) {
          dataError.value = reason;
          reportFailure(reason);
        }
        throw reason;
      }
      if (!isThenable(loaded))
        return apply(destination, loaded);
      dataPending.value = true;
      pending.value = true;
      return loaded.then((value) => apply(destination, value)).catch((reason) => {
        if (currentRequest()) {
          dataError.value = reason;
          reportFailure(reason);
        }
        return failed(reason);
      });
    }
    try {
      if (request === null) {
        outlet.value = null;
        current.value = null;
        finish();
        return false;
      }
      if (external && previous === request) {
        finish();
        window.dispatchEvent(new Event("bingox:location"));
        return true;
      }
      const result = guard(request, previous, abort, currentRequest);
      if (!(result instanceof Promise))
        return accept(result);
      if (!abort.aborted)
        pending.value = true;
      return result.then(accept).catch(failed);
    } catch (reason) {
      return failed(reason);
    }
  }
  function start(request, replace, source) {
    if (evaluating)
      throw new Error("BingoX router: return a redirect instead of calling navigate");
    const id = ++sequence;
    let result;
    try {
      result = transition(request, replace, source);
    } catch (reason) {
      if (sequence === id) {
        latest = Promise.reject(reason);
        void latest.catch(() => {
        });
      }
      throw reason;
    }
    const completion = Promise.resolve(result);
    if (sequence === id)
      latest = completion;
    if (source !== "navigate")
      void completion.catch(() => {
      });
    return result;
  }
  function preload(url) {
    if (disposed)
      return Promise.resolve(false);
    const request = localURL(url);
    const match = resolve(request);
    if (!match.page)
      return Promise.resolve(false);
    const existing = preloads.get(request);
    if (existing)
      return existing;
    const jobs = [
      ...match.layouts.map((entry) => entry.preload).filter((load) => !!load),
      match.preload
    ].filter((load) => !!load).map((load) => Promise.resolve().then(load));
    if (!jobs.length)
      return Promise.resolve(true);
    let task;
    task = Promise.all(jobs).then(() => true).catch((reason) => {
      if (preloads.get(request) === task)
        preloads.delete(request);
      throw reason;
    });
    preloads.set(request, task);
    return task;
  }
  function prefetchIntent(change) {
    const anchor = change.target instanceof Element ? change.target.closest("a[href]") : null;
    if (!anchor || anchor.target && anchor.target !== "_self" || anchor.hasAttribute("download"))
      return;
    const href = anchor.getAttribute("href") || "";
    if (mode === "hash") {
      if (!href.startsWith("#"))
        return;
      void preload(href.slice(1) || "/").catch(() => {
      });
      return;
    }
    if (!href.startsWith(prefix + "/"))
      return;
    void preload(href.slice(prefix.length) || "/").catch(() => {
    });
  }
  function intent(change) {
    if (!(change instanceof CustomEvent) || change.defaultPrevented || change.detail?.mode !== mode)
      return;
    const previous = untrack(() => current.value);
    if (externalPending !== null && !provisional || previous !== null && read() !== previous) {
      change.preventDefault();
      window.dispatchEvent(new Event("bingox:location"));
      return;
    }
    if (previous === null)
      return;
    const { name, value, push } = change.detail;
    if (typeof name !== "string" || value !== null && typeof value !== "string")
      return;
    change.preventDefault();
    const base2 = provisional && externalPending ? externalPending : previous;
    const query = new URLSearchParams(base2.split("?").slice(1).join("?"));
    if (value === null)
      query.delete(name);
    else
      query.set(name, value);
    const request = previous.split("?")[0] + (query.size ? "?" + query : "");
    try {
      start(request, !push, "query");
    } catch {
    }
  }
  function sync(change) {
    if (change.type === "hashchange") {
      const to = change.newURL;
      if (!to || to === hashWrite)
        hashWrite = void 0;
      if (to && to !== location.href)
        return;
    }
    const request = read();
    const query = change.type === "bingox:query";
    if (query && (request === null || change instanceof CustomEvent && change.detail && change.detail !== mode))
      return;
    const push = query && change.cancelable && !change.defaultPrevented;
    if (push)
      change.preventDefault();
    if (request !== null) {
      if (change.type === "hashchange" && provisional && request === untrack(() => current.value))
        return;
      if (externalPending === request && (query || !provisional))
        return;
      const traversal = change.type === "popstate" && running !== void 0;
      if (!traversal && externalPending === null && request === untrack(() => current.value))
        return;
    }
    try {
      start(request, !push, query ? "query" : "browser");
    } catch {
    }
  }
  function sameHashTraversal(change) {
    if (running && hashWrite !== location.href && read() === untrack(() => current.value))
      sync(change);
  }
  onCleanup(() => {
    disposed = true;
    window.removeEventListener(event, sync);
    window.removeEventListener("popstate", sameHashTraversal);
    window.removeEventListener("bingox:query", sync);
    window.removeEventListener("bingox:query-intent", intent);
    if (intentPrefetch) {
      window.removeEventListener("pointerover", prefetchIntent);
      window.removeEventListener("focusin", prefetchIntent);
    }
    try {
      if (provisional)
        restoreQuery(untrack(() => current.value));
    } finally {
      running?.abort();
      running = void 0;
      pending.value = false;
      dataPending.value = false;
    }
  });
  start(read(), true, "browser");
  if (!disposed) {
    window.addEventListener(event, sync);
    if (mode === "hash" && beforeEach)
      window.addEventListener("popstate", sameHashTraversal);
    window.addEventListener("bingox:query", sync);
    if (beforeEach)
      window.addEventListener("bingox:query-intent", intent);
    if (intentPrefetch) {
      window.addEventListener("pointerover", prefetchIntent);
      window.addEventListener("focusin", prefetchIntent);
    }
  }
  const routeView = render(outlet);
  const viewWithErrors = () => {
    const failure = routeFailure.value;
    if (!failure)
      return routeView();
    return component(failure.view, {
      error: failure.error,
      retry: failure.retry,
      params: failure.match.params,
      query: failure.match.query,
      data: failure.match.data
    });
  };
  return {
    get path() {
      return current.value?.split("?")[0] ?? "";
    },
    get url() {
      return current.value;
    },
    get ready() {
      return latest;
    },
    get pending() {
      return pending.value;
    },
    get error() {
      return error.value;
    },
    get data() {
      return data.value;
    },
    get dataPending() {
      return dataPending.value;
    },
    get dataError() {
      return dataError.value;
    },
    href: (url) => link(localURL(url)),
    navigate: (url, replace = false) => start(localURL(url), replace, "navigate"),
    preload,
    prefetch: preload,
    View: () => viewWithErrors
  };
}
export {
  createRouteCache,
  createRouter,
  layout,
  loadRouteData,
  loaderPayloadScript,
  matchRoute,
  parseLoaderPayload,
  readLoaderPayload,
  route,
  serializeLoaderPayload
};
