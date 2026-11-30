(function () {
  "use strict";
  var P = window.PROJECT;
  if (!P) { return; }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function fmt(n) { return Number(n).toLocaleString("en-IN"); }
  function pct(part, whole) { return (Math.round((part / whole) * 1000) / 10).toFixed(1) + "%"; }
  function $(id) { return document.getElementById(id); }

  // Totals computed from the data (never hard-coded)
  function zoneTotal(z) { return z.spaces.reduce(function (a, s) { return a + s[1]; }, 0); }
  var zones = P.areaProgram.map(function (z) { return { z: z, total: zoneTotal(z) }; });
  var builtUp = zones.reduce(function (a, x) { return a + x.total; }, 0);
  var open = P.openArea.reduce(function (a, s) { return a + s[1]; }, 0);
  var site = P.site.sqm;

  // Title and text
  $("title").textContent = P.title;
  $("concept").textContent = P.concept;
  $("footerTitle").textContent = P.title;
  $("abstract").textContent = P.abstract;
  $("geology").textContent = P.geology;
  $("cave").textContent = P.cave;

  // Hero stats
  var stats = [
    [fmt(P.site.sqm) + " sqm", "Site (" + P.site.acres + " acres)"],
    [fmt(builtUp) + " sqm", "Built-up area (" + pct(builtUp, site) + ")"],
    [fmt(open) + " sqm", "Open and landscape (" + pct(open, site) + ")"],
    ["6", "Visitor stages"],
    ["6", "Galleries (Immersion chapters)"]
  ];
  $("heroStats").innerHTML = stats.map(function (s) {
    return '<div class="stat"><strong>' + esc(s[0]) + "</strong><span>" + esc(s[1]) + "</span></div>";
  }).join("");


  // Visitor stages
  function stageId(s) { return "stage-" + s.name.toLowerCase(); }
  $("stageList").innerHTML = P.stages.map(function (s, i) {
    var zone = zones.filter(function (x) { return x.z.name === s.name; })[0];
    return '<li><a class="stage-link" href="#' + stageId(s) + '"><span class="n">' + (i + 1) + '</span><span class="name">' + esc(s.name) +
      '</span><span class="intent">' + esc(s.intent) + " · " + esc(s.character) + " · " +
      (zone ? fmt(zone.total) + " sqm" : "") + '</span><span class="char">' + esc(s.text) + "</span></a></li>";
  }).join("");

  // Stage detail views: one per stage, opened from the stage links
  var detailHost = $("stageDetails");
  var slot = function (label) { return '<div class="slot">' + esc(label) + "</div>"; };
  detailHost.innerHTML = P.stages.map(function (s, i) {
    var zone = zones.filter(function (x) { return x.z.name === s.name; })[0];
    var mv = (P.designMoves && P.designMoves[s.name]) || {};
    var rows = zone ? zone.z.spaces.map(function (sp) {
      return "<tr><td>" + esc(sp[0]) + '</td><td class="num">' + fmt(sp[1]) + "</td></tr>";
    }).join("") + '<tr class="sub"><td>Subtotal</td><td class="num">' + fmt(zone.total) + "</td></tr>" : "";
    var render = s.name === "Threshold"
      ? '<figure class="photo"><img src="img/renders/render-16.webp" alt="Threshold compression block" loading="lazy"><figcaption>Threshold: compression block, 2.6 m ceiling</figcaption></figure>'
      : slot("Render: to be added");
    return '<article class="stage-detail" id="' + stageId(s) + '" hidden>' +
      '<p class="eyebrow">Stage ' + (i + 1) + " of 6</p>" +
      "<h2>" + esc(s.name) + "</h2>" +
      '<p class="lead">' + esc(s.text) + "</p>" +
      "<p><strong>Intent:</strong> " + esc(s.intent) + ". <strong>Character:</strong> " + esc(s.character) + ".</p>" +
      "<h3>Design move</h3>" +
      '<ul class="usp"><li><strong>Spatial:</strong> ' + esc(mv.spatial || "to be added") + "</li>" +
      "<li><strong>Material and light:</strong> " + esc(mv.material || "to be added") + "</li>" +
      "<li><strong>Empty space for future finds:</strong> " + esc(mv.empty || "to be added") + "</li></ul>" +
      "<h3>Spaces and areas</h3>" +
      '<div class="table-wrap"><table class="data"><thead><tr><th scope="col">Space</th><th scope="col" class="num">Area (sqm)</th></tr></thead><tbody>' + rows + "</tbody></table></div>" +
      "<h3>Plans and sections</h3>" +
      '<div class="slot-grid">' + slot("Plan: to be added") + slot("Section: to be added") + slot("Elevation: to be added") + "</div>" +
      "<h3>Renders</h3>" +
      '<div class="slot-grid">' + render + "</div>" +
      '<p class="hero-actions"><a class="btn" href="#sequence">Back to the sequence</a>' +
      (i > 0 ? ' <a class="btn" href="#' + stageId(P.stages[i - 1]) + '">Previous: ' + esc(P.stages[i - 1].name) + "</a>" : "") +
      (i < P.stages.length - 1 ? ' <a class="btn" href="#' + stageId(P.stages[i + 1]) + '">Next: ' + esc(P.stages[i + 1].name) + "</a>" : "") +
      "</p>" +
      "</article>";
  }).join("");

  function showStage() {
    var h = location.hash.replace("#", "");
    var open = h.indexOf("stage-") === 0 && !!document.getElementById(h);
    document.querySelectorAll(".stage-detail").forEach(function (el) { el.hidden = el.id !== h; });
    detailHost.hidden = !open;
    if (open) { detailHost.scrollIntoView({ block: "start" }); }
  }
  window.addEventListener("hashchange", showStage);
  showStage();

  // Schematic intensity (not measured)
  var maxI = Math.max.apply(null, P.intensity);
  $("intensityBars").innerHTML = P.stages.map(function (s, i) {
    var h = Math.round((P.intensity[i] / maxI) * 100);
    return '<div class="col" title="' + esc(s.name) + ' (schematic)"><div class="fill" style="height:' + h +
      '%"></div><div class="lab">' + esc(s.name) + "</div></div>";
  }).join("");

  // Area programme summary
  $("builtUpTotal").textContent = fmt(builtUp) + "";
  $("openTotal").textContent = fmt(open);
  $("builtUpPct").textContent = pct(builtUp, site);
  $("openPct").textContent = pct(open, site);
  $("siteSqm").textContent = fmt(site);
  $("siteSplit").innerHTML =
    '<div class="b" style="width:' + (builtUp / site * 100) + '%"></div><div class="o" style="width:' +
    (open / site * 100) + '%"></div>';
  var splitLegend = document.createElement("div");
  splitLegend.className = "split-legend";
  splitLegend.innerHTML = '<span><i class="dot" style="background:var(--ochre)"></i>Built-up ' + fmt(builtUp) +
    '</span><span><i class="dot" style="background:var(--green)"></i>Open ' + fmt(open) + "</span>";
  $("siteSplit").insertAdjacentElement("afterend", splitLegend);

  // Horizontal bars by zone
  var maxZone = Math.max.apply(null, zones.map(function (x) { return x.total; }));
  $("areaBars").innerHTML = zones.map(function (x) {
    return '<div class="bar-row"><span>' + esc(x.z.name) + '</span><div class="bar-track"><div class="bar-fill" style="width:' +
      (x.total / maxZone * 100).toFixed(1) + '%"></div></div><span class="bar-val">' + fmt(x.total) + " · " +
      pct(x.total, builtUp) + "</span></div>";
  }).join("");

  // Room tables
  $("areaTables").innerHTML = zones.map(function (x) {
    var rows = x.z.spaces.map(function (s) {
      return "<tr><td>" + esc(s[0]) + '</td><td class="num">' + fmt(s[1]) + "</td></tr>";
    }).join("");
    return '<div class="area-group"><h4>' + esc(x.z.name) + "</h4>" +
      (x.z.feeling ? '<p class="note">' + esc(x.z.feeling) + "</p>" : "") +
      '<div class="table-wrap"><table class="data"><thead><tr><th scope="col">Space</th><th scope="col" class="num">Area (sqm)</th></tr></thead><tbody>' +
      rows + '<tr class="sub"><td>Subtotal</td><td class="num">' + fmt(x.total) + "</td></tr></tbody></table></div></div>";
  }).join("");

  $("openRows").innerHTML = P.openArea.map(function (s) {
    return "<tr><td>" + esc(s[0]) + '</td><td class="num">' + fmt(s[1]) + "</td></tr>";
  }).join("") + '<tr class="sub"><td>Total open area</td><td class="num">' + fmt(open) + "</td></tr>";

  // CSV export of the whole programme
  $("csvBtn").addEventListener("click", function () {
    var lines = ["Group,Zone,Space,Area (sqm)"];
    zones.forEach(function (x) {
      x.z.spaces.forEach(function (s) {
        lines.push([x.z.group, '"' + x.z.name + '"', '"' + s[0] + '"', s[1]].join(","));
      });
    });
    P.openArea.forEach(function (s) { lines.push(["open", "Open and landscape", '"' + s[0] + '"', s[1]].join(",")); });
    lines.push("Total,,Built-up," + builtUp);
    lines.push("Total,,Open," + open);
    lines.push("Total,,Site," + site);
    var blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "narihalla_area_programme.csv";
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 0);
  });

  // Climate
  $("climateRows").innerHTML = P.climate.map(function (c) {
    return "<tr><td>" + esc(c.parameter) + "</td><td>" + esc(c.value) + "</td><td>" + esc(c.source) + "</td></tr>";
  }).join("");

  // SWOT
  $("swot").innerHTML = Object.keys(P.swot).map(function (k) {
    return "<div><h4>" + esc(k) + "</h4><ul>" + P.swot[k].map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></div>";
  }).join("");

  // Case studies
  $("caseCards").innerHTML = P.caseStudies.map(function (c) {
    return '<article class="card"><h3>' + esc(c.name) + '</h3><p class="note">' + esc(c.meta) + "</p><ul>" +
      c.points.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul></article>";
  }).join("");

  // Open items and references
  $("openList").innerHTML = P.openItems.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("");
  $("refList").innerHTML = P.references.map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("");

  // Master plan: tap to open full view, close with the Close button, Escape or a tap outside the image
  var planOpen = document.querySelector(".plan-open");
  var planDialog = document.getElementById("planDialog");
  if (planOpen && planDialog && typeof planDialog.showModal === "function") {
    var viewerImg = planDialog.querySelector("img");
    var planImg = planOpen.querySelector("img");
    planOpen.addEventListener("click", function () {
      viewerImg.src = planImg.src;
      viewerImg.alt = planImg.alt;
      planDialog.showModal();
    });
    planDialog.querySelector(".plan-close").addEventListener("click", function () { planDialog.close(); });
    planDialog.addEventListener("click", function (e) { if (e.target === planDialog) { planDialog.close(); } });

    // Every other gallery image opens in the same full-view dialog
    document.querySelectorAll(".renders img, .surr img, .card.mat img, .photo img").forEach(function (img) {
      img.addEventListener("click", function () {
        viewerImg.src = img.currentSrc || img.src;
        viewerImg.alt = img.alt;
        planDialog.showModal();
      });
    });
  }

  // Key figures under the area chart
  var areaStats = $("areaStats");
  if (areaStats) {
    areaStats.innerHTML = [
      [fmt(site) + " sqm", "Total site (10 acres)"],
      [fmt(builtUp) + " sqm", "Built-up area"],
      [fmt(open) + " sqm", "Open and landscape"],
      [pct(builtUp, site), "Built-up share of site"]
    ].map(function (s) {
      return '<div class="stat"><strong>' + esc(s[0]) + "</strong><span>" + esc(s[1]) + "</span></div>";
    }).join("");
  }

  // Print summary (used by the browser's print function; hidden on screen)
  var printSummary = $("printSummary");
  if (printSummary) {
    $("psTitle").textContent = P.title;
    $("psAbstract").textContent = P.abstract;
    $("psFigures").innerHTML = [
      "Total site: " + fmt(site) + " sqm (" + P.site.acres + " acres)",
      "Built-up area: " + fmt(builtUp) + " sqm (" + pct(builtUp, site) + ")",
      "Open and landscape area: " + fmt(open) + " sqm (" + pct(open, site) + ")"
    ].map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("");
    $("psStages").innerHTML = P.stages.map(function (s) {
      return "<li><strong>" + esc(s.name) + ":</strong> " + esc(s.text) + "</li>";
    }).join("");
  }

  // Section search: type a word, pick a section from the list
  var searchInput = $("siteSearch");
  var searchList = $("searchResults");
  var topbarEl = document.querySelector(".topbar");
  if (searchInput && searchList) {
    var sectionIndex = Array.prototype.slice.call(document.querySelectorAll("main > section")).map(function (sec) {
      var h = sec.querySelector("h2");
      return { id: sec.id, title: h ? h.textContent.trim() : sec.id, text: sec.textContent.toLowerCase() };
    }).filter(function (x) { return x.id; });

    var renderSearch = function () {
      var q = searchInput.value.trim().toLowerCase();
      if (!q) { searchList.hidden = true; searchList.innerHTML = ""; return; }
      var hits = sectionIndex.filter(function (x) { return x.text.indexOf(q) !== -1; }).slice(0, 8);
      searchList.innerHTML = hits.length
        ? hits.map(function (h) { return '<li><a href="#' + h.id + '">' + esc(h.title) + "</a></li>"; }).join("")
        : '<li><span class="search-empty">No match</span></li>';
      searchList.hidden = false;
    };
    searchInput.addEventListener("input", renderSearch);
    searchInput.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { searchInput.value = ""; renderSearch(); searchInput.blur(); }
      if (e.key === "Enter") {
        var first = searchList.querySelector("a");
        if (first) { location.hash = first.getAttribute("href"); searchList.hidden = true; }
      }
    });
    document.addEventListener("click", function (e) {
      var inResults = e.target.closest && e.target.closest(".search-results a");
      if (inResults) {
        searchList.hidden = true;
        if (topbarEl) { topbarEl.classList.remove("menu-open"); }
        return;
      }
      if (!e.target.closest || !e.target.closest(".search")) { searchList.hidden = true; }
    });
  }

  // Reading progress bar and back-to-top button
  var progressBar = document.querySelector(".progress");
  var toTop = document.querySelector(".to-top");
  var onScrollPosition = function () {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var p = max > 0 ? window.scrollY / max : 0;
    if (progressBar) { progressBar.style.transform = "scaleX(" + Math.min(1, Math.max(0, p)).toFixed(4) + ")"; }
    if (toTop) { toTop.classList.toggle("show", window.scrollY > 600); }
  };
  window.addEventListener("scroll", onScrollPosition, { passive: true });
  window.addEventListener("resize", onScrollPosition);
  onScrollPosition();
  if (toTop) {
    toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  }

  // Comment box: copies the text, since the hosted page cannot send messages itself
  var commentForm = $("commentForm");
  if (commentForm) {
    commentForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var box = $("commentText");
      var status = $("commentStatus");
      var text = box.value.trim();
      if (!text) { status.textContent = "Write a comment first."; return; }
      var fallback = function () {
        box.select();
        status.textContent = "Press Ctrl+C to copy the selected text, then paste it into an email or message.";
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          status.textContent = "Copied. Paste it into an email or message to send it.";
        }, fallback);
      } else {
        fallback();
      }
    });
  }

  // Phone menu: open and close the section list from the Menu button
  var menuBtn = document.querySelector(".menu-btn");
  var topbar = document.querySelector(".topbar");
  if (menuBtn && topbar) {
    menuBtn.addEventListener("click", function () {
      var open = topbar.classList.toggle("menu-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    document.querySelectorAll(".topbar nav a").forEach(function (a) {
      a.addEventListener("click", function () {
        topbar.classList.remove("menu-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Integrity warning if the data ever stops adding up
  var ok = builtUp === P.totals.builtUp && open === P.totals.open && builtUp + open === site;
  if (!ok) {
    var w = document.createElement("p");
    w.className = "badge warn";
    w.textContent = "Warning: area data does not reconcile with the stated totals.";
    $("area").insertBefore(w, $("area").children[1]);
  }
})();
