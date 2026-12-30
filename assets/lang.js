(function () {
  var root = document.documentElement, lang = null;
  try { lang = localStorage.getItem("lang"); } catch (e) {}
  var query = new URLSearchParams(location.search).get("lang");
  if (query === "en" || query === "zh") lang = query;
  if (lang !== "en" && lang !== "zh") lang = /^zh/i.test(navigator.language) ? "zh" : "en";

  function apply() {
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang === "zh" ? "zh-Hant" : "en");
    document.title = document.querySelector("title").getAttribute("data-" + lang);
    try { localStorage.setItem("lang", lang); } catch (e) {}
  }
  apply(); // runs in <head>, so the page never flashes the other language

  document.addEventListener("DOMContentLoaded", function () {
    var button = document.getElementById("lang");
    function label() { button.textContent = lang === "zh" ? "EN" : "中文"; }
    label();
    button.addEventListener("click", function () {
      lang = lang === "zh" ? "en" : "zh";
      apply();
      label();
    });
  });
})();
