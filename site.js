"use strict";
(() => {
  const supported = ["ru", "en", "zh-Hans"];
  const normalize = value => {
    const language = String(value || "").toLowerCase();
    if (language.startsWith("ru")) return "ru";
    if (language.startsWith("zh")) return "zh-Hans";
    return "en";
  };
  const query = new URLSearchParams(location.search).get("lang");
  let stored = null;
  try { stored = localStorage.getItem("flower-magic-language") || localStorage.getItem("flower-magic-site-language"); } catch {}
  let language = supported.includes(query) ? query : supported.includes(stored) ? stored : normalize(navigator.language);
  const titles = JSON.parse(document.querySelector("#page-titles").textContent);

  function apply(next) {
    language = supported.includes(next) ? next : normalize(next);
    document.documentElement.lang = language;
    document.documentElement.dataset.language = language;
    document.title = titles[language];
    document.querySelectorAll(".language button").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.language === language)));
    document.querySelectorAll("[data-local-link]").forEach(link => {
      const url = new URL(link.getAttribute("href"), location.href);
      url.searchParams.set("lang", language);
      link.href = url.href;
    });
    try { localStorage.setItem("flower-magic-site-language", language); } catch {}
  }
  document.querySelectorAll(".language button").forEach(button => button.addEventListener("click", () => apply(button.dataset.language)));
  apply(language);
})();
