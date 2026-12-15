(function () {
  var cats = (window.CATEGORIES || []).filter(function (c) { return c.videos && c.videos.length; });
  var work = document.getElementById("work");
  var nav = document.getElementById("nav-links");
  var tags = document.getElementById("hero-tags");

  function thumb(v) {
    if (v.youtube) return "https://i.ytimg.com/vi/" + encodeURIComponent(v.youtube) + "/hqdefault.jpg";
    if (v.thumb) {
      var size = v.h > v.w ? "720x1280" : "1280x" + Math.round(1280 * v.h / v.w);
      return "https://embed-ssl.wistia.com/deliveries/" + v.thumb + ".jpg?image_crop_resized=" + size;
    }
    return "https://fast.wistia.com/embed/medias/" + v.id + "/swatch";
  }
  function fmt(s) {
    if (!s) return "";
    var m = Math.floor(s / 60), r = Math.round(s % 60);
    return m + ":" + (r < 10 ? "0" : "") + r;
  }

  tags.textContent = cats.map(function (c) { return c.title; }).join("  ·  ");

  cats.forEach(function (cat) {
    var a = document.createElement("a");
    a.href = "#" + cat.slug;
    a.innerHTML = '<span class="l-full"></span><span class="l-short"></span>';
    a.querySelector(".l-full").textContent = cat.title.replace(" Projects", "");
    a.querySelector(".l-short").textContent = cat.short || cat.title;
    nav.appendChild(a);

    var sec = document.createElement("section");
    sec.className = "section";
    sec.id = cat.slug;
    sec.innerHTML = '<h2 class="section__title"><span class="slash" aria-hidden="true"></span></h2>';
    sec.querySelector("h2").appendChild(document.createTextNode(cat.title));

    var grid = document.createElement("div");
    grid.className = "grid" + (cat.vertical ? " grid--vertical" : "");

    cat.videos.forEach(function (v) {
      var card = document.createElement("button");
      card.type = "button";
      card.className = "card";
      card.setAttribute("aria-label", "Play: " + v.title);
      card.innerHTML =
        '<span class="card__media"><img loading="lazy" alt=""><span class="card__play" aria-hidden="true"></span>' +
        (v.duration ? '<span class="card__time">' + fmt(v.duration) + "</span>" : "") +
        '</span><span class="card__title"></span>';
      card.querySelector("img").src = thumb(v);
      card.querySelector(".card__title").textContent = v.title;
      card.addEventListener("click", function () { open(v); });

      var item = document.createElement("div");
      item.className = "item";
      item.appendChild(card);
      if (v.link && /^https:\/\//.test(v.link)) {
        var link = document.createElement("a");
        link.className = "card__link";
        link.href = v.link;
        link.target = "_blank";
        link.rel = "noopener";
        link.textContent = v.linkText || "TikTok link";
        item.appendChild(link);
      }
      grid.appendChild(item);
    });

    sec.appendChild(grid);
    work.appendChild(sec);
  });

  var c = document.createElement("a");
  c.href = "#contact";
  c.textContent = "Contact";
  nav.appendChild(c);

  // ---- Player (lightbox) ----
  var player = document.getElementById("player");
  var frame = document.getElementById("player-frame");
  var title = document.getElementById("player-title");
  var lastFocus = null;

  function open(v) {
    lastFocus = document.activeElement;
    frame.style.setProperty("--ar", v.w + " / " + v.h);
    frame.classList.toggle("is-vertical", v.h > v.w);
    var src = v.youtube
      ? "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(v.youtube) + "?autoplay=1&rel=0"
      : "https://fast.wistia.net/embed/iframe/" + encodeURIComponent(v.id) + "?autoPlay=true";
    frame.innerHTML = '<iframe allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowfullscreen title=""></iframe>';
    frame.querySelector("iframe").src = src;
    frame.querySelector("iframe").title = v.title;
    title.textContent = v.title;
    player.hidden = false;
    document.body.classList.add("no-scroll");
    document.getElementById("player-close").focus();
  }
  function close() {
    player.hidden = true;
    frame.innerHTML = "";
    document.body.classList.remove("no-scroll");
    if (lastFocus) lastFocus.focus();
  }
  document.getElementById("player-close").addEventListener("click", close);
  player.addEventListener("click", function (e) { if (e.target === player) close(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !player.hidden) close(); });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
