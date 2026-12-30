(function () {
  var root = document.documentElement, button = document.getElementById("lang"), title = document.querySelector("title");
  function set(lang) {
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang === "zh" ? "zh-Hant" : "en");
    document.title = title.getAttribute("data-" + lang);
    button.textContent = lang === "zh" ? "EN" : "中文";
    try { localStorage.setItem("lang", lang); } catch (e) {}
  }
  var saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  var query = new URLSearchParams(location.search).get("lang");
  set(query === "en" || query === "zh" ? query : saved || (/^zh/i.test(navigator.language) ? "zh" : "en"));
  button.addEventListener("click", function () {
    set(root.getAttribute("data-lang") === "zh" ? "en" : "zh");
  });
})();
