/* GeoAI page: content lists and the Provo land-cover map. */
(function () {
  "use strict";

  /* ---------- Content (edit here) ---------- */
  // Areas inside the Provo city boundary, from the random-forest map.
  var LULC = {
    bounds: [[40.185653, -111.740962], [40.328871, -111.536829]],
    classes: [
      { name: "Grass & shrub", km2: 35.24, color: "#b8d877" },
      { name: "Built-up", km2: 33.94, color: "#d1495b" },
      { name: "Trees", km2: 31.24, color: "#1b7837" },
      { name: "Bare / sparse", km2: 5.84, color: "#c9b8a0" },
      { name: "Water", km2: 4.82, color: "#2b7bba" },
      { name: "Cropland", km2: 3.37, color: "#f2c14e" }
    ]
  };

  var APPS = [
    {
      where: "Utah, USA",
      title: "Great Salt Lake surface water, 1984–2026",
      text: "Maps open water on the lake itself every year from Landsat with a water index, leaving out Willard Bay, Utah Lake and other nearby water. Move the year slider or click the chart to compare any year with the 1987 high stand. Open water fell from about 5,840 km² in 1986 to a low of about 2,290 km² in 2016, and was about 2,340 km² in 2022.",
      tags: ["Landsat", "Water index (MNDWI)", "Time series"],
      links: [["Open app ↗", "https://legeberew.projects.earthengine.app/view/great-salt-lake-surface-water"]]
    },
    {
      where: "USA · Pakistan · Mozambique",
      title: "Flood mapping from Sentinel-1 radar",
      text: "Detects flooding by comparing radar images from a dry reference period with images taken during the flood. Radar sees through cloud, so it works while it is still raining. Covers the March 2019 Missouri River flood in Nebraska and Iowa, Hurricane Harvey near Houston in 2017, the 2022 Sindh monsoon floods and Cyclone Idai at Beira in 2019.",
      tags: ["Sentinel-1 SAR", "Change detection", "Disaster response"],
      links: [["Open app ↗", "https://legeberew.projects.earthengine.app/view/sentinel-1-flood-mapping"]]
    },
    {
      where: "Utah County, USA",
      title: "Irrigated land and crop water use",
      text: "Finds irrigated fields as cultivated land that stays green in midsummer, then measures their April to October water use from OpenET satellite evapotranspiration. In 2024 about 195 km² were irrigated and used roughly 145 million m³ of water.",
      tags: ["Sentinel-2", "OpenET", "Irrigation"],
      links: [["Open app ↗", "https://legeberew.projects.earthengine.app/view/utah-county-irrigation-water-use"]]
    },
    {
      where: "Ethiopia · 11 regions",
      title: "Change in cropland greenness and water use since 2018",
      text: "Compares each year with 2018, region by region, in two seasons. The main rainy season (June to October) covers all cropland, nearly all of it rain-fed, using MODIS greenness and FAO WaPOR evapotranspiration. January to March shows cropland that stays green, which is irrigation in most places and belg rain in others. Greenness follows the weather and cannot tell a planted field from a weedy fallow, so the figures describe how the season went and not how much land was farmed.",
      tags: ["MODIS", "Sentinel-2", "FAO WaPOR"],
      links: [["Open app ↗", "https://legeberew.projects.earthengine.app/view/ethiopia-irrigation-water-use"]]
    },
    {
      where: "Ethiopia · 2017–2025",
      title: "Crop types from Google satellite embeddings",
      text: "Separates maize, wheat and barley, and other annual crops using Google's AlphaEarth satellite embeddings, a 64-number summary of every 10 m pixel for each year. A random forest trained on ESA WorldCereal 2021 labels agrees with that product on 76% of 2,221 samples from held-out blocks. Move the year slider, or click a field to see its crop class in each year.",
      tags: ["Satellite embeddings", "Random forest", "Crop mapping"],
      links: [["Open app ↗", "https://legeberew.projects.earthengine.app/view/ethiopia-crop-types"]]
    },
    {
      where: "Nebraska, USA · 2017–2025",
      title: "Crop types from Google satellite embeddings",
      text: "Maps corn, soybeans, winter wheat, alfalfa and sorghum field by field from Google's AlphaEarth satellite embeddings. A random forest trained on the USDA Cropland Data Layer for 2022 agrees with the USDA map on 84% of held-out samples for that year and on 91% for 2024, a year it never saw. Switch between the model and the USDA map, or click a field to compare them year by year.",
      tags: ["Satellite embeddings", "USDA CDL", "Crop mapping"],
      links: [["Open app ↗", "https://legeberew.projects.earthengine.app/view/nebraska-crop-types"]]
    },
    {
      where: "Miandoab, Iran",
      title: "Crop type classification",
      text: "Maps crop types across the Miandoab Irrigation Scheme from seasonal Sentinel-2 composites. Pick a classifier (SVM, CART, gradient boosting, k-nearest neighbours or random forest) and compare its accuracy and the area of each crop.",
      tags: ["Sentinel-2", "Crop mapping", "Classifier comparison"],
      links: [["Open app ↗", "https://ee-enock37.projects.earthengine.app/view/crop-type-classification"]]
    },
    {
      where: "Mekelle, Ethiopia",
      title: "Mekelle City land use and land cover change, 2000–2020",
      text: "Shows how the city's land cover changed over twenty years, using the GLAD global land cover and land use dataset. Choose a year, or click any point to read its class in each year.",
      tags: ["Land cover change", "GLAD GLCLU", "Urban growth"],
      links: [["Open app ↗", "https://enock37.users.earthengine.app/view/mekelle-city-lulc"]]
    },
    {
      where: "Miandoab, Iran",
      title: "Crop type map",
      text: "The classified crop map for the Miandoab Irrigation Scheme with its legend: alfalfa, apple and pear, grapes, sugar beet, wheat and barley, irrigated vegetables, bare land, built-up and water.",
      tags: ["Sentinel-2", "Crop mapping"],
      links: [["Open app ↗", "https://ee-enock37.projects.earthengine.app/view/crop-type-map"]]
    }
  ];

  var WORK = [
    {
      where: "Deep learning · Global floods",
      title: "Flood mapping with a vision transformer",
      text: "Prithvi-EO-2.0, the NASA/IBM geospatial foundation model, fine-tuned to map flood water from Sentinel-1 and Sentinel-2 on Sen1Floods11. It matches a tuned spectral-index baseline on the test set (0.80 vs 0.79 IoU) and beats it on a flood event held out of training (0.77 vs 0.71 IoU).",
      tags: ["Vision transformer", "Sentinel-1/2", "Flood mapping"],
      links: [["Code ↗", "https://github.com/anomaitech/flood-vit"]]
    },
    {
      where: "Published study · Utah",
      title: "Groundwater storage in the Great Salt Lake Basin",
      text: "Basin-wide groundwater storage change for 2002–2024 from GRACE and GRACE-FO satellite gravity, GLDAS, CHIRPS and well records, checked against an independent GPS-based estimate.",
      tags: ["GRACE", "Groundwater", "Remote sensing"],
      links: [["Paper ↗", "https://doi.org/10.1111/1752-1688.70163"], ["Map story ↗", "https://anomaitech.github.io/gslb_presentation/"]]
    },
    {
      where: "Research · Global",
      title: "GEOGloWS runoff bias correction",
      text: "LSTM-based bias correction of GEOGloWS global streamflow forecasts, applied to gridded runoff before routing.",
      tags: ["LSTM", "Streamflow", "Gridded data"],
      links: [["Code ↗", "https://github.com/anomaitech/geoglows_grid_runoff_correction"]]
    },
    {
      where: "Web GIS · Tethys Platform",
      title: "GWapp",
      text: "A groundwater well analysis app: upload well data, organize it by basin, and explore locations and time series on an interactive map.",
      tags: ["Web GIS", "Groundwater", "Tethys"],
      links: [["Code ↗", "https://github.com/anomaitech/tethys_gslb"]]
    }
  ];

  /* ---------- Helpers ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function card(x) {
    return '<article class="project"><div class="project-body">' +
      '<span class="where">' + esc(x.where) + "</span>" +
      "<h3>" + esc(x.title) + "</h3><p>" + esc(x.text) + "</p>" +
      '<ul class="tags">' + x.tags.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" +
      '<div class="links">' + x.links.map(function (l) {
        return '<a class="chip" href="' + esc(l[1]) + '" target="_blank" rel="noopener">' + esc(l[0]) + "</a>";
      }).join("") + "</div></div></article>";
  }

  document.getElementById("apps-grid").innerHTML = APPS.map(card).join("");
  document.getElementById("work-grid").innerHTML = WORK.map(card).join("");
  document.getElementById("footer-text").textContent = "© " + new Date().getFullYear() + " Henok Teklu";

  /* ---------- Legend ---------- */
  var total = LULC.classes.reduce(function (a, c) { return a + c.km2; }, 0);
  var max = Math.max.apply(null, LULC.classes.map(function (c) { return c.km2; }));
  document.getElementById("legend").innerHTML = LULC.classes.map(function (c) {
    return '<li><span class="sw" style="background:' + c.color + '"></span><span>' + esc(c.name) + "</span>" +
      '<span class="val">' + c.km2.toFixed(1) + " km²<small>" + Math.round(100 * c.km2 / total) + "%</small></span>" +
      '<span class="bar"><i style="width:' + (100 * c.km2 / max).toFixed(1) + "%;background:" + c.color + '"></i></span></li>';
  }).join("");
  document.getElementById("total").textContent = "City area mapped: " + total.toFixed(1) + " km².";

  /* ---------- Map ---------- */
  if (!window.L) return;
  var map = L.map("map", { scrollWheelZoom: false, zoomSnap: 0.25 });
  var bases = {
    light: L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }),
    sat: L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
      maxZoom: 19, attribution: "Imagery &copy; Esri, Maxar, Earthstar Geographics"
    })
  };
  bases.light.addTo(map);
  var overlay = L.imageOverlay("assets/geoai/provo_lulc.png", LULC.bounds, {
    opacity: 0.85, alt: "Land cover classes for Provo",
    attribution: "Land cover: contains modified Copernicus Sentinel data 2026"
  }).addTo(map);
  map.fitBounds(LULC.bounds, { padding: [10, 10] });

  fetch("assets/geoai/provo_boundary.geojson").then(function (r) { return r.json(); }).then(function (g) {
    L.geoJSON(g, { style: { color: "#0d2538", weight: 1.6, fill: false }, interactive: false }).addTo(map);
  }).catch(function () {});

  document.getElementById("opacity").addEventListener("input", function (e) {
    overlay.setOpacity(e.target.value / 100);
  });
  var buttons = document.querySelectorAll(".seg button");
  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      buttons.forEach(function (o) { o.classList.toggle("on", o === b); });
      Object.keys(bases).forEach(function (k) { map.removeLayer(bases[k]); });
      bases[b.getAttribute("data-base")].addTo(map);
      overlay.bringToFront();
    });
  });
  map.on("click", function () { map.scrollWheelZoom.enable(); });

  /* ---------- Crashes and transit ---------- */
  var SEV_COLORS = ["#9bb7c4", "#f2d16b", "#f0a04b", "#d1495b", "#5c1a33"];
  var smap = L.map("smap", { scrollWheelZoom: false, preferCanvas: true });
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(smap);
  smap.setView([40.66, -111.9], 10);
  smap.on("click", function () { smap.scrollWheelZoom.enable(); });

  fetch("assets/geoai/transit_safety.json").then(function (r) { return r.json(); }).then(function (D) {
    var canvas = L.canvas({ padding: 0.3 });
    // Stops get their own pane underneath the crashes.
    smap.createPane("stops").style.zIndex = 390;
    var stopCanvas = L.canvas({ padding: 0.3, pane: "stops" });
    L.geoJSON(D.counties, { style: { color: "#0d2538", weight: 1.2, fill: false, dashArray: "4 4" }, interactive: false }).addTo(smap);

    var stops = L.layerGroup(D.stops.map(function (s) {
      return L.circleMarker([s[0], s[1]], { renderer: stopCanvas, pane: "stops", radius: 2, stroke: false, fillColor: "#1f8a87", fillOpacity: 0.55, interactive: false });
    }));
    // Draw the least severe first so fatal crashes stay visible on top.
    var order = D.crashes.map(function (c, i) { return i; }).sort(function (a, b) { return D.crashes[a][2] - D.crashes[b][2]; });
    var markers = [];
    order.forEach(function (i) {
      var c = D.crashes[i];
      var m = L.circleMarker([c[0], c[1]], { renderer: canvas, radius: 4, weight: 0.6, color: "#fff", fillColor: SEV_COLORS[c[2]], fillOpacity: 0.9 });
      m.bindPopup("<b>" + esc(D.sev[c[2]]) + "</b><br>" + c[3] + " · " + esc(D.light[c[4]]) +
        "<br>" + c[5] + " m to an intersection<br>" + c[6] + " m to a transit stop");
      m.addTo(smap); markers[i] = m;
    });

    document.getElementById("sev-key").innerHTML = D.sev.map(function (n, i) {
      return '<li><span style="background:' + SEV_COLORS[i] + '"></span>' + esc(n) + "</li>";
    }).join("");

    var ref = 5, refBtns = document.querySelectorAll(".seg.wide button");
    var distEl = document.getElementById("dist"), yearEl = document.getElementById("year");
    var fmt = function (n) { return n.toLocaleString("en-US"); };

    function update() {
      var maxD = +distEl.value, yr = +yearEl.value, bins = 20, hist = [], sev = [0, 0, 0, 0, 0], pool = 0, n = 0, i;
      for (i = 0; i < bins; i++) hist.push(0);
      D.crashes.forEach(function (c, idx) {
        var inYear = !yr || c[3] === yr, hit = inYear && c[ref] <= maxD;
        if (inYear) pool++;
        if (hit) { n++; sev[c[2]]++; hist[Math.min(bins - 1, Math.floor(c[ref] / maxD * bins))]++; }
        markers[idx].setStyle(hit ? { fillColor: SEV_COLORS[c[2]], fillOpacity: 0.9, opacity: 1, radius: 4 }
                                  : { fillColor: "#8a99a3", fillOpacity: inYear ? 0.22 : 0, opacity: 0, radius: 3 });
      });
      var what = ref === 5 ? "an intersection" : "a transit stop";
      document.getElementById("dist-val").textContent = fmt(maxD) + " m";
      document.getElementById("s-count").textContent = pool ? (100 * n / pool).toFixed(1) + "%" : "–";
      document.getElementById("s-text").textContent = fmt(n) + " of " + fmt(pool) + " crashes" + (yr ? " in " + yr : "") + " were within " + fmt(maxD) + " m of " + what + ".";
      var top = Math.max.apply(null, hist) || 1, w = 100 / bins;
      document.getElementById("hist").innerHTML = '<svg viewBox="0 0 100 44" preserveAspectRatio="none">' + hist.map(function (v, b) {
        var h = 40 * v / top;
        return '<rect x="' + (b * w + 0.4).toFixed(2) + '" y="' + (42 - h).toFixed(2) + '" width="' + (w - 0.8).toFixed(2) + '" height="' + h.toFixed(2) + '" rx="0.6"><title>' +
          Math.round(b * maxD / bins) + "–" + Math.round((b + 1) * maxD / bins) + " m: " + v + " crashes</title></rect>";
      }).join("") + '</svg><div class="axis"><span>0 m</span><span>distance</span><span>' + fmt(maxD) + " m</span></div>";
      document.getElementById("sevbar").innerHTML = n ? sev.map(function (v, s) {
        return v ? '<i style="width:' + (100 * v / n).toFixed(2) + "%;background:" + SEV_COLORS[s] + '" title="' + esc(D.sev[s]) + ": " + v + '"></i>' : "";
      }).join("") : "";
      document.getElementById("s-severe").textContent = n ? "Fatal or serious injury: " + (100 * (sev[3] + sev[4]) / n).toFixed(1) + "% of these crashes (" + sev[4] + " fatal)." : "No crashes in this selection.";
    }

    refBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        refBtns.forEach(function (o) { o.classList.toggle("on", o === b); });
        ref = +b.getAttribute("data-ref"); update();
      });
    });
    distEl.addEventListener("input", update);
    yearEl.addEventListener("change", update);
    document.getElementById("show-stops").addEventListener("change", function (e) {
      if (e.target.checked) { stops.addTo(smap); } else { smap.removeLayer(stops); }
    });
    update();
  }).catch(function () {
    document.getElementById("s-text").textContent = "The crash data could not be loaded.";
  });
})();
