// WebKitGTK builds `navigator.language` from the process locale: with `LANG=C.UTF-8` it is
// `"C"`, not a valid BCP 47 tag, and Intl constructors throw a RangeError on it.
// uPlot builds an `Intl.NumberFormat(navigator.language)` while its module loads, so the app
// never renders. Imported first by `src/main.tsx`, so the value is valid before any module reads it.
function isValidLocale(tag: string): boolean {
  try {
    Intl.getCanonicalLocales(tag);
    return true;
  } catch {
    return false;
  }
}

if (!isValidLocale(navigator.language)) {
  const locale = navigator.languages.find(isValidLocale) ?? "en-US";
  Object.defineProperty(navigator, "language", { configurable: true, get: () => locale });
}
