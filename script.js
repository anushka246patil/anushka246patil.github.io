/* Puts the words from content.js on the page and runs the rainwater section.
   You shouldn't need to edit this file. */
(function () {
  "use strict";
  var C = window.CONTENT;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var get = function (path) { return path.split(".").reduce(function (o, k) { return o && o[k]; }, C); };

  // make an element: el("p", "class", "text", [children])
  function el(tag, cls, text, kids) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    (kids || []).forEach(function (k) { if (k) n.append(k); });
    return n;
  }

  /* ---------- words ---------- */
  $$("[data-t]").forEach(function (n) {
    var t = get(n.dataset.t);
    if (t) n.textContent = t; else n.remove();
  });
  $$("[data-paras]").forEach(function (n) {
    get(n.dataset.paras).forEach(function (t) { n.append(el("p", "", t)); });
  });

  function outLink(cls, text, href, label) {
    var a = el("a", cls, text);
    a.href = href; a.target = "_blank"; a.rel = "noopener";
    a.append(el("span", "sr", (label ? ": " + label : "") + " (opens in a new tab)"));
    return a;
  }
  function pairs(items, a, b) {
    return items.map(function (i) { return el("div", "", "", [el("dt", "", i[a]), el("dd", "", i[b])]); });
  }
  function certs(items) {
    return items.map(function (c) {
      return el("li", "", "", [el("span", "strong", c.title), el("span", "", c.from + ", " + c.date)]);
    });
  }

  var lists = {
    menu: function () {
      return C.menu.map(function (m) { var a = el("a", "", m.label); a.href = m.to; return el("li", "", "", [a]); });
    },
    numbers: function () {
      var out = [];
      C.numbers.forEach(function (n) {
        var s = el("span", "", "", [n.before ? n.before + " " : "", el("strong", "", n.figure), " " + n.label]);
        out.push(s, " ");
      });
      return out;
    },
    steps: function () {
      return C.rainwater.steps.map(function (s) {
        return el("li", "step", "", [el("div", "step-art"), el("div", "step-text", "", [el("h3", "", s.title), el("p", "", s.text)])]);
      });
    },
    facts: function () { return pairs(C.stage.facts, "label", "text"); },
    papers: function () {
      var r = C.research;
      var out = r.papers.map(function (p) {
        return el("li", "paper", "", [
          el("p", "paper-role", p.role),
          el("div", "paper-main", "", [
            el("h3", "", "", [outLink("", p.title, p.link)]),
            el("p", "strong", p.journal),
            p.doi ? el("p", "doi", p.doi) : null,
            el("p", "paper-text", p.text)
          ]),
          outLink("read", r.linkText, p.link, p.title)
        ]);
      });
      if (r.upcoming && r.upcoming.text) {
        out.push(el("li", "paper upcoming", "", [el("p", "paper-role", r.upcoming.role), el("p", "", r.upcoming.text)]));
      }
      return out;
    },
    projects: function () {
      return C.projects.others.map(function (p) {
        return el("article", "", "", [el("h3", "", p.title), el("p", "status", p.status), el("p", "", p.text)]);
      });
    },
    jobs: function () {
      return C.experience.jobs.map(function (j) {
        return el("li", "", "", [
          el("p", "dates", j.dates, [j.datesNote ? el("span", "", j.datesNote) : null]),
          el("div", "job", "", [el("h3", "", j.role), el("p", "strong", j.place), el("p", "", j.text)])
        ]);
      });
    },
    roles: function () { return pairs(C.leadership.others, "title", "text"); },
    skills: function () { return pairs(C.background.skills, "label", "text"); },
    languages: function () { return pairs(C.background.languages, "label", "text"); },
    certs: function () { return certs(C.background.certifications); },
    moreCerts: function () { return certs(C.background.moreCertifications); }
  };
  $$("[data-list]").forEach(function (n) {
    lists[n.dataset.list]().forEach(function (k) { n.append(k); });
  });

  var land = C.leadership.main.countries;
  land.forEach(function (name, i) { // each name stays on one line
    var end = i === land.length - 1 ? "." : i === land.length - 2 ? " and " : ", ";
    $("#countries").append(el("span", "country", name), end);
  });

  /* ---------- links, photos and CV (hidden when empty in content.js) ---------- */
  $$("[data-email]").forEach(function (a) { a.href = "mailto:" + C.links.email; });
  $("#email-text").textContent = C.links.email;
  $$("[data-linkedin]").forEach(function (a) { a.href = C.links.linkedin; a.append(el("span", "sr", " (opens in a new tab)")); });
  $$("[data-cv]").forEach(function (a) {
    if (!C.links.cv) { a.remove(); return; }
    a.href = C.links.cv; a.setAttribute("download", "");
    a.append(el("span", "sr", " (PDF)"));
  });
  $$("[data-photo]").forEach(function (fig) {
    var src = get(fig.dataset.photo);
    if (!src) { fig.remove(); return; }
    var img = el("img"), size = fig.dataset.size.split(" ");
    img.alt = get(fig.dataset.alt) || "";
    img.width = size[0]; img.height = size[1]; img.loading = "lazy";
    img.onerror = function () { fig.remove(); }; // a missing photo never leaves an empty box
    img.src = src;
    fig.append(img);
    if (fig.dataset.caption && get(fig.dataset.caption)) fig.append(el("figcaption", "", get(fig.dataset.caption)));
  });

  /* ---------- phone menu ---------- */
  var menuButton = $(".menu-button"), menu = $("#menu");
  function setMenu(open) {
    menuButton.setAttribute("aria-expanded", open);
    menuButton.textContent = open ? "Close" : "Menu";
    menu.classList.toggle("open", open);
  }
  menuButton.addEventListener("click", function () { setMenu(menuButton.getAttribute("aria-expanded") !== "true"); });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu.classList.contains("open")) { setMenu(false); menuButton.focus(); }
  });

  /* ---------- the rainwater story ---------- */
  var template = $("#scene"), sticky = $(".stage-sticky"), section = $(".rainwater");
  var steps = $$(".step"), still = window.matchMedia("(prefers-reduced-motion: reduce)");
  var FULL = 0.94, live = null, queued = false;

  function newScene(step, fill) {
    var s = template.content.firstElementChild.cloneNode(true);
    s.dataset.step = step;
    s.style.setProperty("--fill", fill);
    return s;
  }
  function setUpStory() {
    sticky.textContent = "";
    steps.forEach(function (li) { $(".step-art", li).textContent = ""; });
    section.classList.toggle("still", still.matches);
    if (still.matches) {
      live = null;
      steps.forEach(function (li, i) {
        var s = newScene(i + 1, i > 1 ? FULL : 0);
        s.setAttribute("aria-label", C.rainwater.steps[i].picture);
        $(".step-art", li).append(s);
      });
    } else {
      live = newScene(1, 0);
      live.removeAttribute("role");
      sticky.append(live);
      updateStory();
    }
  }
  function updateStory() {
    queued = false;
    if (!live) return;
    var stacked = window.matchMedia("(max-width: 859px)").matches;
    var line = window.innerHeight * (stacked ? 0.8 : 0.6), now = 0, box;
    steps.forEach(function (li, i) { if (li.getBoundingClientRect().top <= line) now = i; });
    box = steps[2].getBoundingClientRect();
    var fill = now < 2 ? 0 : now > 2 ? FULL : Math.min(1, Math.max(0, (line - box.top) / (box.height * 0.85))) * FULL;
    if (live.dataset.step !== String(now + 1)) live.dataset.step = now + 1;
    live.style.setProperty("--fill", fill.toFixed(3));
    steps.forEach(function (li, i) { li.classList.toggle("now", i === now); });
  }
  function queue() { if (!queued) { queued = true; requestAnimationFrame(updateStory); } }
  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue);
  still.addEventListener("change", setUpStory);
  setUpStory();
  // the rain only moves while the section is on screen
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (e) { section.classList.toggle("on-screen", e[0].isIntersecting); }).observe(section);
  }

  /* ---------- the roof calculator: litres = roof area x rainfall x 0.8 ---------- */
  var roof = $("#roof"), rain = $("#rain"), calcFill = $(".calc-tank .fill"), K = C.calculator;
  var MOST = roof.max * rain.max * 0.8; // a full tank, 120,000 litres
  function calculate() {
    var litres = Math.round(roof.value * rain.value * 0.8);
    $("#litres").textContent = litres.toLocaleString("en-US");
    $("#roof-value").textContent = roof.value + " " + K.roofUnit;
    $("#rain-value").textContent = rain.value + " " + K.rainUnit;
    calcFill.style.transform = "scaleY(" + litres / MOST + ")";
    [[roof, K.roofUnit], [rain, K.rainUnit]].forEach(function (p) {
      p[0].setAttribute("aria-valuetext", p[0].value + " " + p[1]);
      p[0].style.setProperty("--at", (p[0].value - p[0].min) / (p[0].max - p[0].min) * 100 + "%");
    });
  }
  roof.addEventListener("input", calculate);
  rain.addEventListener("input", calculate);
  calculate();

  // sections get their height from the words above, so go to the linked section once they are in place
  if (location.hash.length > 1) {
    var target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
  }
})();
