import { dictationFailureText, dictationPhaseLabel } from "../labels";
import {
  DEFAULT_LOCALE,
  LOCALES,
  MESSAGES,
  type MessageTree,
  createTranslator,
  en,
  format,
  formatDateTime,
  interpolate,
  intlTag,
  leafPaths,
  lookup,
  pluralForm,
  resolveLocale,
  translate,
  zhCN,
  zhT,
  zhTW,
} from "./index";

const CJK = /[一-鿿]/;

describe("i18n dictionaries", () => {
  it("regression: every locale dictionary has the same key set", () => {
    const reference = leafPaths(zhCN);
    expect(reference.length).toBeGreaterThan(400);
    expect(new Set(reference).size).toBe(reference.length);
    for (const locale of LOCALES) {
      const paths = leafPaths(MESSAGES[locale]);
      expect(paths).toHaveLength(reference.length);
      expect(new Set(paths)).toEqual(new Set(reference));
    }
  });

  it("the English dictionary carries no CJK text except the language names themselves", () => {
    const allowed = new Set([
      // Each language is named in itself (an endonym, like `English`) in the option list.
      "settings.general.locale.zh-cn",
      "settings.general.locale.zh-tw",
      "language.zh",
      "language.yue",
      "language.ja",
      "language.ko",
    ]);
    const tree: MessageTree = en;
    const offenders = leafPaths(tree).filter((path) => {
      if (allowed.has(path)) return false;
      const leaf = lookup(tree, path);
      const text = typeof leaf === "string" ? leaf : `${leaf?.one ?? ""}${leaf?.other ?? ""}`;
      return CJK.test(text);
    });
    expect(offenders).toEqual([]);
  });

  it("every plural leaf has both non-empty forms in every locale", () => {
    for (const locale of LOCALES) {
      const tree: MessageTree = MESSAGES[locale];
      const leaves = leafPaths(tree).map((path) => lookup(tree, path));
      expect(leaves.filter((leaf) => leaf === undefined)).toEqual([]);
      const plurals = leaves.filter((leaf) => leaf !== undefined && typeof leaf !== "string");
      expect(plurals.length).toBeGreaterThan(3);
      expect(
        plurals.filter(
          (leaf) => typeof leaf === "string" || leaf?.one.length === 0 || leaf?.other.length === 0,
        ),
      ).toEqual([]);
    }
  });

  /** Simplified glyphs a Traditional screen never shows. Only unambiguous ones: `台`, `里`, `后`,
   *  `与` are correct Traditional characters inside other words (「控制台」, 「阿里」, 「参与」). */
  const SIMPLIFIED_ONLY =
    "别识录时开写设条这机务语润个词复记会电脑选对听无结动贴请说备内则输发启连认规钥键换统预应没历关显处导为话点确码试过删标当页额边择实载";

  it("regression: no leaf of the Traditional dictionary keeps a Simplified glyph", () => {
    // 2026-12-08: `zh-TW.ts` is derived from `zh-CN.ts`; a value copied over by hand, or a merge
    // that took the Simplified side, would put Mainland wording on a 繁體 screen.
    const offenders: string[] = [];
    for (const path of leafPaths(zhTW)) {
      const leaf = lookup(zhTW, path);
      const text = typeof leaf === "string" ? leaf : `${leaf?.one ?? ""}${leaf?.other ?? ""}`;
      const hits = text.match(new RegExp(`[${SIMPLIFIED_ONLY}]`, "g"));
      if (hits !== null) offenders.push(`${path}: ${[...new Set(hits)].join("")}`);
    }
    expect(offenders).toEqual([]);
  });

  it("the Traditional dictionary reads as a person familiar with Traditional software would write it", () => {
    // Script alone is not enough: these are the words the Simplified product uses for the same
    // thing, and 繁體 Chinese software does not.
    expect(translate("zh-TW", "common.save")).toBe("儲存");
    expect(translate("zh-TW", "common.clipboardUnavailable")).toBe("無法存取剪貼簿 · 未複製");
    expect(translate("zh-TW", "page.readout.injectPaste")).toBe("貼上到游標處");
    expect(translate("zh-TW", "home.engine.livePreview")).toBe("即時預覽");
    expect(translate("zh-TW", "settings.general.locale.zh-tw")).toBe("繁體中文");
    expect(translate("zh-TW", "settings.general.locale.zh-cn")).toBe("簡體中文");
    // …and the two Chinese dictionaries really do differ, so the file is not a copy of zh-CN.
    for (const key of [
      "common.save",
      "page.readout.injectPaste",
      "home.engine.livePreview",
    ] as const) {
      expect(translate("zh-TW", key)).not.toBe(translate("zh-CN", key));
    }
    // Product, provider and model names are not translated.
    expect(translate("zh-TW", "engines.provider.baidu")).toBe("百度智能雲語音");
  });
});

describe("resolveLocale", () => {
  it("follows the explicit setting and the browser language for system", () => {
    expect(resolveLocale("zh-cn", "en-US")).toBe("zh-CN");
    expect(resolveLocale("zh-tw", "en-US")).toBe("zh-TW");
    expect(resolveLocale("en", "zh-CN")).toBe("en");
    expect(resolveLocale("system", "zh-CN")).toBe("zh-CN");
    expect(resolveLocale("system", "zh")).toBe("zh-CN");
    // A Traditional environment gets the Traditional interface (2026-12-08: 繁體中文 became a
    // language of its own; the shell's `TrayLocale::for_language` follows the same rule).
    expect(resolveLocale("system", "ZH-Hant-TW")).toBe("zh-TW");
    expect(resolveLocale("system", "zh-TW")).toBe("zh-TW");
    expect(resolveLocale("system", "zh-HK")).toBe("zh-TW");
    expect(resolveLocale("system", "zh-MO")).toBe("zh-TW");
    expect(resolveLocale("system", "zh-Hant")).toBe("zh-TW");
    expect(resolveLocale("system", "zh-Hans-TW")).toBe("zh-CN");
    expect(resolveLocale("system", "en-GB")).toBe("en");
    expect(resolveLocale("system", "")).toBe("en");
    expect(intlTag("zh-CN")).toBe("zh-CN");
    expect(intlTag("zh-TW")).toBe("zh-TW");
    expect(intlTag("en")).toBe("en-US");
  });
});

describe("format", () => {
  it("interpolates named parameters and leaves unknown ones visible", () => {
    expect(interpolate("{n} 条 · {name}", { n: 3, name: "x" })).toBe("3 条 · x");
    expect(interpolate("{n} 条", undefined)).toBe("{n} 条");
    expect(interpolate("{missing}", { n: 1 })).toBe("{missing}");
  });

  it("picks the plural form by locale and count", () => {
    expect(pluralForm("zh-CN", 1)).toBe("other");
    expect(pluralForm("zh-TW", 1)).toBe("other");
    expect(pluralForm("en", 1)).toBe("one");
    expect(pluralForm("en", 2)).toBe("other");
    expect(translate("en", "count.entries", { n: 1 })).toBe("1 entry");
    expect(translate("en", "count.entries", { n: 2 })).toBe("2 entries");
    expect(translate("zh-CN", "count.entries", { n: 1 })).toBe("1 条");
    expect(translate("zh-TW", "count.entries", { n: 1 })).toBe("1 條");
    // A plural key without a count falls back to `other`.
    expect(translate("en", "count.entries")).toBe("{n} entries");
  });

  it("returns the key itself for a missing or non-leaf path", () => {
    const tree: MessageTree = zhCN;
    expect(format("zh-CN", tree, "nope.nothing", undefined)).toBe("nope.nothing");
    expect(format("zh-CN", tree, "shell.nav", undefined)).toBe("shell.nav");
    expect(lookup(tree, "shell.nav.home.deeper")).toBeUndefined();
    expect(lookup(tree, "count.entries.one")).toBeUndefined();
  });

  it("createTranslator caches per locale and exposes the Intl tag", () => {
    const a = createTranslator("en");
    expect(createTranslator("en")).toBe(a);
    expect(a.tag).toBe("en-US");
    expect(a.messages).toBe(en);
    expect(a.t("shell.nav.home")).toBe("Home");
    expect(zhT.locale).toBe(DEFAULT_LOCALE);
    expect(zhT.t("shell.nav.home")).toBe("首页");
  });

  it("formatDateTime uses the locale's Intl formatter", () => {
    const ms = Date.UTC(2026, 8, 24, 12, 0, 0);
    expect(formatDateTime("en", ms, { month: "short", timeZone: "UTC" })).toBe("Sep");
    expect(formatDateTime("zh-CN", ms, { month: "numeric", timeZone: "UTC" })).toBe("9月");
  });
});

describe("dictation failure codes", () => {
  it("regression: dictation failure codes are localized", () => {
    const failed = { phase: "failed" as const, message: "asr: 503", code: "no_speech" as const };
    expect(dictationFailureText(failed, "zh-CN")).toBe("没有听到声音");
    expect(dictationFailureText(failed, "en")).toBe("No speech detected");
    expect(dictationPhaseLabel(failed, 0, "en").text).toBe("Failed · No speech detected");
    expect(dictationPhaseLabel({ ...failed, text: "kept" }, 0, "zh-CN").text).toBe(
      "未插入 · 没有听到声音",
    );
    for (const code of ["audio", "asr", "refine", "inject"] as const) {
      expect(dictationFailureText({ ...failed, code }, "en")).not.toMatch(CJK);
      expect(dictationFailureText({ ...failed, code }, "zh-CN")).toMatch(CJK);
    }
    // `unknown` and a missing code fall back to the core's own message.
    expect(dictationFailureText({ ...failed, code: "unknown" }, "en")).toBe("asr: 503");
    expect(dictationFailureText({ phase: "failed", message: "boom" }, "en")).toBe("boom");
  });
});
