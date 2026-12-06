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
      where: "Notebook · Utah",
      title: "Pedestrian crashes and transit access",
      text: "Spatial analysis of pedestrian crashes in the Utah Transit Authority service area. Earth Engine computes each crash's distance to the nearest intersection and bus stop, and an XGBoost model then relates crash severity to those distances, weather, speed and driver age.",
      tags: ["Earth Engine", "geemap", "XGBoost", "Road safety"],
      links: [["Open notebook ↗", "https://colab.research.google.com/drive/1SW_6lL-KankEs-vDj8prsvMQDufiFNRo?usp=sharing"]]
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
    light: L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
      maxZoom: 19, subdomains: "abcd",
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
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
})();
