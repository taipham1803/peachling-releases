(function () {
  var doc = document, reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // App Store buttons
  var url = window.APP_STORE_URL;
  if (url) doc.querySelectorAll("[data-appstore]").forEach(function (el) {
    var a = doc.createElement("a");
    a.className = el.className.replace("is-soon", "").trim();
    a.href = url;
    a.textContent = "Download on the App Store";
    el.replaceWith(a);
  });

  // Gentle scroll reveal
  var items = doc.querySelectorAll(".reveal");
  if (!reduce && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (el) { io.observe(el); });
    doc.documentElement.classList.add("motion");
  }

  // Example keepsake that writes in the name and age by itself
  var card = doc.querySelector("[data-keepsake]");
  if (card) {
    var people = [
      { name: "Mia", age: "3 months", date: "14 March", tone: "a" },
      { name: "Theo", age: "8 months", date: "2 June", tone: "b" },
      { name: "Lily", age: "1 year", date: "21 September", tone: "c" }
    ];
    var i = 0, buttons = doc.querySelectorAll("[data-person]"), timer;
    var show = function (n) {
      i = n;
      var p = people[n];
      card.setAttribute("data-tone", p.tone);
      ["name", "age", "date"].forEach(function (k) { card.querySelector("[data-" + k + "]").textContent = p[k]; });
      buttons.forEach(function (b, j) { b.setAttribute("aria-pressed", j === n); });
    };
    buttons.forEach(function (b, j) { b.addEventListener("click", function () { clearInterval(timer); show(j); }); });
    if (!reduce) timer = setInterval(function () { show((i + 1) % people.length); }, 3600);
  }

  // Film: big play button, native controls afterwards, calm fallback when the file is not there
  var film = doc.querySelector(".film");
  if (film) {
    var video = film.querySelector("video"), play = film.querySelector(".film-play"), note = film.querySelector(".film-note");
    var missing = function () {
      film.classList.add("is-missing");
      video.controls = false;
      play.hidden = true;
      note.hidden = false;
    };
    video.controls = false;
    play.hidden = false;
    var source = video.querySelector("source");
    source.addEventListener("error", missing);
    video.addEventListener("error", missing);
    if (video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) missing();
    play.addEventListener("click", function () {
      video.muted = false;
      video.controls = true;
      var p = video.play();
      if (p) p.catch(function (err) { if (err.name === "NotSupportedError") missing(); });
    });
    video.addEventListener("play", function () { play.hidden = true; video.controls = true; });
  }
})();
