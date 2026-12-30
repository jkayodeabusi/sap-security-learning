(function () {
  var v = document.getElementById("viewer"); if (!v) return;
  var slides = [].slice.call(v.querySelectorAll(".slide")), thumbs = [].slice.call(v.querySelectorAll(".thumb"));
  var total = slides.length, cur = 1, box = document.getElementById("notesbox"), chk = document.getElementById("shownotes");
  var count = document.getElementById("count");
  function go(n, fromHash) {
    n = Math.max(1, Math.min(total, n)); cur = n;
    slides.forEach(function (s, i) { s.hidden = (i + 1 !== n); });
    thumbs.forEach(function (t, i) { t.setAttribute("aria-current", i + 1 === n ? "true" : "false"); });
    count.textContent = n + " / " + total;
    var t = slides[n - 1].querySelector("template");
    box.textContent = t ? t.content.textContent || t.textContent : "";
    var img = slides[n - 1].querySelector("img"); if (img) img.loading = "eager";
    var nx = slides[n]; if (nx) { var ni = nx.querySelector("img"); if (ni) ni.loading = "eager"; }
    var th = thumbs[n - 1]; if (th && th.scrollIntoView) { var st = v.querySelector(".strip"); st.scrollLeft = th.offsetLeft - st.clientWidth / 2 + th.clientWidth / 2; }
    if (!fromHash && history.replaceState) history.replaceState(null, "", "#" + n);
  }
  v.addEventListener("click", function (e) {
    var b = e.target.closest("[data-step]"); if (b) { go(cur + parseInt(b.getAttribute("data-step"), 10)); return; }
    var t = e.target.closest("[data-go]"); if (t) go(parseInt(t.getAttribute("data-go"), 10));
  });
  document.addEventListener("keydown", function (e) {
    if (e.target.matches("input, textarea")) return;
    if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") { e.preventDefault(); go(cur + 1); }
    else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); go(cur - 1); }
    else if (e.key === "Home") go(1); else if (e.key === "End") go(total);
    else if (e.key === "f") fs();
  });
  var sx = null;
  v.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
  v.addEventListener("touchend", function (e) { if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1)); sx = null; });
  chk.addEventListener("change", function () { box.hidden = !chk.checked; });
  function fs() { if (document.fullscreenElement) document.exitFullscreen(); else if (v.requestFullscreen) v.requestFullscreen(); }
  document.querySelector("[data-fs]").addEventListener("click", function (e) { e.preventDefault(); fs(); });
  var h = parseInt((location.hash || "").slice(1), 10);
  go(h >= 1 && h <= total ? h : 1, true);
})();
