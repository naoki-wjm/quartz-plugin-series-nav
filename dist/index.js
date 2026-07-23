import { createRequire } from 'module';

createRequire(import.meta.url);

// node_modules/@quartz-community/utils/dist/path.js
function simplifySlug(fp) {
  const res = stripSlashes(trimSuffix(fp, "index"), true);
  return res.length === 0 ? "/" : res;
}
function slugifyFilePath(fp, excludeExt) {
  fp = stripSlashes(fp);
  const ext = getFileExtension(fp);
  const withoutFileExt = fp.replace(new RegExp(ext + "$"), "");
  const finalExt = [".md", ".html", void 0].includes(ext) ? "" : ext;
  let slug2 = _sluggify(withoutFileExt);
  if (endsWith(slug2, "_index")) {
    slug2 = slug2.replace(/_index$/, "index");
  }
  const segments = slug2.split("/");
  if (segments.length >= 2 && segments[segments.length - 1] === segments[segments.length - 2]) {
    segments[segments.length - 1] = "index";
    slug2 = segments.join("/");
  }
  return slug2 + (finalExt ?? "");
}
function joinSegments(...args) {
  if (args.length === 0) {
    return "";
  }
  let joined = args.filter((segment) => segment !== "" && segment !== "/").map((segment) => stripSlashes(segment)).join("/");
  const first = args[0];
  const last = args[args.length - 1];
  if (first?.startsWith("/")) {
    joined = "/" + joined;
  }
  if (last?.endsWith("/")) {
    joined = joined + "/";
  }
  return joined;
}
function endsWith(s2, suffix) {
  return s2 === suffix || s2.endsWith("/" + suffix);
}
function trimSuffix(s2, suffix) {
  if (endsWith(s2, suffix)) {
    s2 = s2.slice(0, -suffix.length);
  }
  return s2;
}
function stripSlashes(s2, onlyStripPrefix) {
  if (s2.startsWith("/")) {
    s2 = s2.substring(1);
  }
  if (!onlyStripPrefix && s2.endsWith("/")) {
    s2 = s2.slice(0, -1);
  }
  return s2;
}
function getFileExtension(s2) {
  return s2.match(/\.[A-Za-z0-9]+$/)?.[0];
}
function pathToRoot(slug2) {
  let rootPath = slug2.split("/").filter((x2) => x2 !== "").slice(0, -1).map((_2) => "..").join("/");
  if (rootPath.length === 0) {
    rootPath = ".";
  }
  return rootPath;
}
function resolveRelative(current, target) {
  const res = joinSegments(pathToRoot(current), simplifySlug(target));
  return res;
}
function slugifyPath(s2) {
  return s2.split("/").map(
    (segment) => segment.replace(/\s/g, "-").replace(/&/g, "-and-").replace(/%/g, "-percent").replace(/\?/g, "").replace(/#/g, "").replace(/[<>:"|*]/g, "").toLowerCase()
  ).join("/").replace(/\/$/, "");
}
function _sluggify(s2) {
  return slugifyPath(s2);
}

// node_modules/@quartz-community/utils/dist/lang.js
function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

// src/i18n/locales/en-US.ts
var en_US_default = {
  components: {
    seriesNav: {
      prev: "\u2190 Previous",
      toc: "Back to index",
      next: "Next \u2192",
      ariaLabel: "Series navigation"
    }
  }
};

// src/i18n/locales/ja-JP.ts
var ja_JP_default = {
  components: {
    seriesNav: {
      prev: "\u2190 \u524D\u306E\u8A71",
      toc: "\u76EE\u6B21\u3078\u623B\u308B",
      next: "\u6B21\u306E\u8A71 \u2192",
      ariaLabel: "\u524D\u5F8C\u306E\u8A71"
    }
  }
};

// src/i18n/index.ts
var locales = {
  "en-US": en_US_default,
  "ja-JP": ja_JP_default
};
function i18n(locale) {
  return locales[locale] ?? en_US_default;
}

// src/components/styles/seriesNav.scss
var seriesNav_default = ".series-nav {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 1rem;\n  margin: 2rem 0 1rem 0;\n  padding-top: 1rem;\n  border-top: 1px solid var(--lightgray);\n}\n.series-nav > div {\n  flex: 1;\n}\n.series-nav > div.series-nav-toc {\n  text-align: center;\n}\n.series-nav > div.series-nav-next {\n  text-align: right;\n}\n.series-nav a {\n  display: inline-block;\n  font-weight: 600;\n}";
var l;
l = { __e: function(n2, l2, u3, t2) {
  for (var i2, r2, o2; l2 = l2.__; ) if ((i2 = l2.__c) && !i2.__) try {
    if ((r2 = i2.constructor) && null != r2.getDerivedStateFromError && (i2.setState(r2.getDerivedStateFromError(n2)), o2 = i2.__d), null != i2.componentDidCatch && (i2.componentDidCatch(n2, t2 || {}), o2 = i2.__d), o2) return i2.__E = i2;
  } catch (l3) {
    n2 = l3;
  }
  throw n2;
} }, "function" == typeof Promise ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, Math.random().toString(8);

// node_modules/preact/jsx-runtime/dist/jsxRuntime.mjs
var f2 = 0;
function u2(e2, t2, n2, o2, i2, u3) {
  t2 || (t2 = {});
  var a2, c2, p2 = t2;
  if ("ref" in p2) for (c2 in p2 = {}, t2) "ref" == c2 ? a2 = t2[c2] : p2[c2] = t2[c2];
  var l2 = { type: e2, props: p2, key: n2, ref: a2, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: --f2, __i: -1, __u: 0, __source: i2, __self: u3 };
  if ("function" == typeof e2 && (a2 = e2.defaultProps)) for (c2 in a2) void 0 === p2[c2] && (p2[c2] = a2[c2]);
  return l.vnode && l.vnode(l2), l2;
}

// src/components/SeriesNav.tsx
function parseNextTarget(next) {
  if (typeof next !== "string") return null;
  const match = next.match(/\[\[([^\]|#]+)/);
  const target = (match?.[1] ?? next).trim();
  return target.length > 0 ? target : null;
}
function folderOf(slug2) {
  return slug2.split("/").slice(0, -1).join("/");
}
function resolveTarget(fromSlug, target, slugSet, byBasename) {
  const targetSlug = slugifyFilePath(target + ".md");
  if (target.includes("/")) {
    return slugSet.has(targetSlug) ? targetSlug : null;
  }
  const folder = folderOf(fromSlug);
  const sibling = folder.length > 0 ? `${folder}/${targetSlug}` : targetSlug;
  if (slugSet.has(sibling)) return sibling;
  const candidates = byBasename.get(targetSlug);
  return candidates?.length === 1 ? candidates[0] ?? null : null;
}
function buildIndex(allFiles) {
  const slugSet = /* @__PURE__ */ new Set();
  const byBasename = /* @__PURE__ */ new Map();
  for (const f3 of allFiles) {
    if (!f3.slug) continue;
    slugSet.add(f3.slug);
    const base = f3.slug.split("/").at(-1);
    const list = byBasename.get(base);
    if (list) list.push(f3.slug);
    else byBasename.set(base, [f3.slug]);
  }
  return { slugSet, byBasename };
}
var SeriesNav_default = (() => {
  const SeriesNav = ({
    fileData,
    allFiles,
    displayClass,
    cfg
  }) => {
    const t2 = i18n(cfg?.locale ?? "en-US").components.seriesNav;
    const slug2 = fileData.slug;
    const { slugSet, byBasename } = buildIndex(allFiles);
    const frontmatter = fileData.frontmatter;
    const nextTarget = parseNextTarget(frontmatter?.next);
    const nextSlug = nextTarget ? resolveTarget(slug2, nextTarget, slugSet, byBasename) : null;
    const prevFile = allFiles.find((f3) => {
      if (!f3.slug) return false;
      const fm = f3.frontmatter;
      const target = parseNextTarget(fm?.next);
      return target !== null && resolveTarget(f3.slug, target, slugSet, byBasename) === slug2;
    });
    if (!prevFile && !nextSlug) {
      return null;
    }
    const tocSlug = folderOf(slug2);
    const hasToc = tocSlug.length > 0 && slugSet.has(tocSlug);
    return /* @__PURE__ */ u2("nav", { class: classNames(displayClass, "series-nav"), "aria-label": t2.ariaLabel, children: [
      /* @__PURE__ */ u2("div", { class: "series-nav-prev", children: prevFile && /* @__PURE__ */ u2("a", { href: resolveRelative(slug2, prevFile.slug), children: t2.prev }) }),
      /* @__PURE__ */ u2("div", { class: "series-nav-toc", children: hasToc && /* @__PURE__ */ u2("a", { href: resolveRelative(slug2, tocSlug), children: t2.toc }) }),
      /* @__PURE__ */ u2("div", { class: "series-nav-next", children: nextSlug && /* @__PURE__ */ u2("a", { href: resolveRelative(slug2, nextSlug), children: t2.next }) })
    ] });
  };
  SeriesNav.css = seriesNav_default;
  return SeriesNav;
});

// src/index.ts
var manifest = {
  name: "series-nav",
  displayName: "Series Nav",
  description: "Previous/next episode navigation for serialized content, driven by a `next` frontmatter link.",
  version: "1.0.0",
  category: ["component"],
  quartzVersion: ">=5.0.0"
};

export { SeriesNav_default as SeriesNav, manifest };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map