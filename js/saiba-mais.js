// Termos que abrem as caixas "saiba mais" e o botão que fecha e volta ao texto.
(function () {
  var origem = {};
  function abre(id, termo) {
    var d = document.getElementById(id);
    if (!d) return;
    if (termo) origem[id] = termo;
    d.open = true;
    d.classList.remove("sm-acabou-de-abrir");
    void d.offsetWidth;
    d.classList.add("sm-acabou-de-abrir");
    d.scrollIntoView({ behavior: "smooth", block: "nearest" });
    var s = d.querySelector("summary");
    if (s) s.focus({ preventScroll: true });
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest("a.sm-termo");
    if (a) {
      e.preventDefault();
      abre(a.getAttribute("data-sm"), a);
      history.replaceState(null, "", "#" + a.getAttribute("data-sm"));
      return;
    }
    var b = e.target.closest(".sm-fechar");
    if (b) {
      var d = b.closest("details");
      d.open = false;
      var t = origem[d.id];
      (t || d).scrollIntoView({ behavior: "smooth", block: "center" });
      if (t) t.focus({ preventScroll: true });
      history.replaceState(null, "", location.pathname + location.search);
    }
  });
  function pelaUrl() {
    if (location.hash.indexOf("#sm-") === 0) abre(location.hash.slice(1));
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", pelaUrl);
  else pelaUrl();
  window.addEventListener("hashchange", pelaUrl);
})();
