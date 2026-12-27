// ==UserScript==
// @name         Geo-ports
// @namespace    geo-ports
// @version      1.10.2
// @description  Geo-ports: adds custom airport buildings (Delhi, Bengaluru, Tokyo, Hong Kong, Shanghai, Beijing, Dubai) to GeoFS. Models load only when you are nearby, and each one is marked on the nav map.
// @author       The-Maharaja
// @icon         data:image/png;base64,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
// @icon64       data:image/png;base64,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
// @match        *://geo-fs.com/*
// @match        *://*.geo-fs.com/*
// @grant        none
// @run-at       document-start
// @updateURL    https://raw.githubusercontent.com/The-Maharaja/Geo-Ports/main/geo-ports.user.js
// @downloadURL  https://raw.githubusercontent.com/The-Maharaja/Geo-Ports/main/geo-ports.user.js
// ==/UserScript==

(function () {
"use strict";

const LOG = "[Geo-ports]";

/* ================= SETTINGS ================= */
const CHECK_EVERY_MS = 2000;   // how often distances are checked
const MAX_LOADS_PER_CHECK = 1; // stream models in one at a time so a busy airport never loads everything at once
const UNLOAD_FACTOR = 1.2;     // a model is removed at loadRadius * this (avoids flicker at the edge)

/* ================= MODELS =================
      Paste configs copied from the Geo-ports Dev Tool here (one object per model).
      url:        the .glb link (the key must be `url`, not `modelUrl`).
      loadRadius: metres from the camera within which this model is loaded.
      hideTiles:  optional list of GeoFS building-tile names (e.g. "10_1672_385") that are not loaded, which hides
                  EVERY default building inside those tiles. Only for places where a custom model replaces them.
      mode: "absolute" (default), "relative", or "clamp". */
const MODELS = [
{
name: "Delhi ATC Tower",
country: "IN",
by: "The-Maharaja",
url: "https://cdn.jsdelivr.net/gh/The-Maharaja/Geofs-Delhi-ATC@main/Delhi%20ATC.glb",
lat: 28.556167,
lon: 77.092494,
alt: 237.0,
heading: 90.0,
scale: 1.0,
mode: "absolute",
loadRadius: 20000,
mapIcon: { key: "delhi_atc", e: [-16.0, 16.0], n: [-8.8, 8.9] }
},

/* ---- Bengaluru (VOBL) ---- */
{
name: "BLR ATC Tower",
country: "IN",
by: "SpeedBird4284",
url: "https://cdn.jsdelivr.net/gh/greenairways/test@latest/speedbirdfiles/ATC%20tower.glb",
lat: 13.198876,
lon: 77.705320,
alt: 894.90,
heading: 90.0,
scale: 1.0,
mode: "absolute",
loadRadius: 20000,
mapIcon: { key: "blr_atc", e: [-14.2, 13.7], n: [-10.2, 17.8] }
},
{
name: "BLR Cargo Building (DHL, FedEx, UPS)",
country: "IN",
by: "SpeedBird4284",
url: "https://cdn.jsdelivr.net/gh/greenairways/test@latest/speedbirdfiles/DHL%20+%20FedEx%20+%20UPS%20building.glb",
lat: 13.200860,
lon: 77.695280,
alt: 895.54,
heading: 0.0,
scale: 1.02,
mode: "absolute",
loadRadius: 20000,
mapIcon: { key: "blr_cargo", e: [-82.1, 79.1], n: [-136.8, 36.7] }
},
{
name: "BLR Shell Gas Station",
country: "IN",
by: "SpeedBird4284",
url: "https://cdn.jsdelivr.net/gh/greenairways/test@latest/speedbirdfiles/Shell%20gas%20station.glb",
lat: 13.199997,
lon: 77.690975,
alt: 896.06,
heading: 180.0,
scale: 1.0,
mode: "absolute",
loadRadius: 20000
},
{
name: "BLR IndiGo MRO",
country: "IN",
by: "SpeedBird4284",
url: "https://cdn.jsdelivr.net/gh/greenairways/test@latest/speedbirdfiles/IndiGo%20MRO%20VOBL.glb",
lat: 13.200824,
lon: 77.686726,
alt: 909.40,
heading: 90.0,
scale: 1.02,
mode: "absolute",
loadRadius: 20000
},
{
name: "BLR Blue Dart Express Terminal 2",
country: "IN",
by: "SpeedBird4284",
url: "https://cdn.jsdelivr.net/gh/greenairways/test@latest/speedbirdfiles/BLUE%20DART%20EXPRESS%20TERMINAL%202%20(TWO).glb",
lat: 13.200524,
lon: 77.694243,
alt: 905.60,
heading: 180.9,
scale: 1.0,
mode: "absolute",
loadRadius: 20000
},
{
name: "BLR Arch and Plane-spotting Tower",
country: "IN",
by: "SpeedBird4284",
url: "https://cdn.jsdelivr.net/gh/SpeedBird4284/GeoFS-3D-buildings@main/BIAL Arch + Plane spotting TWR.glb",
lat: 13.210457,
lon: 77.719766,
alt: 895.60,
heading: 115.5,
scale: 1.0,
mode: "absolute",
loadRadius: 20000
},
{
name: "BLR T1",
country: "IN",
by: "The-Maharaja",
url: "https://cdn.jsdelivr.net/gh/The-Maharaja/BLR-T1-for-geofs@main/BLR_T1_v2.glb",
lat: 13.200438,
lon: 77.710730,
alt: 895.00,
heading: 90.0,
scale: 1.070,
mode: "absolute",
mapIcon: { key: "blr_t1", e: [-354.5, 383.9], n: [-98.0, 145.1] },
loadRadius: 20000
},
{
name: "BLR Water Tank and Plane Spotter",
country: "IN",
by: "SpeedBird4284",
url: "https://cdn.jsdelivr.net/gh/SpeedBird4284/GeoFS-3D-buildings@main/Water tank + Plane spotter.glb",
lat: 13.210214,
lon: 77.719833,
alt: 895.60,
heading: 115.5,
scale: 1.0,
mode: "absolute",
loadRadius: 20000
},
{
name: "Indian Flag",
country: "IN",
by: "The-Maharaja",
url: "https://cdn.jsdelivr.net/gh/The-Maharaja/BLR-T1-for-geofs@main/Indian%20flag.glb",
lat: 13.198722,
lon: 77.709631,
alt: 894.60,
heading: 90.0,
scale: 1.00,
mode: "absolute",
loadRadius: 20000
},

/* ---- Hong Kong (VHHH) ---- */
{
name: "VHHH Hong Kong Terminal 1",
country: "HK",
by: "rdpsitw",
// Optimised copy of rdpsitw's VHHH model: same geometry, much smaller file and textures.
url: "https://cdn.jsdelivr.net/gh/The-Maharaja/Geo-Ports@main/VHHH_optimized.glb",
lat: 22.313954,
lon: 113.930337,
alt: 3.55,
heading: 0.0,
scale: 1.0,
mode: "absolute",
loadRadius: 20000,
// The tile that holds the old default airport buildings (the same tile greenairways' old OSM addon blocked).
hideTiles: ["10_1672_385"],
mapIcon: { key: "vhhh_t1", e: [-829.9, 734.7], n: [-560.1, 623.5] }
},

{
name: "VHHH Hong Kong Tower (south)",
country: "HK",
by: "rdpsitw",
url: "https://cdn.jsdelivr.net/gh/rdpsitw/place-to-put-models@main/HKGtower.glb",
lat: 22.310210,
lon: 113.921530,
alt: 12.0,
heading: 70.0,
scale: 3.526,
mode: "absolute",
loadRadius: 20000
},

/* ---- Tokyo Haneda (RJTT) ---- */
{
name: "RJTT Haneda Terminal 1",
country: "JP",
by: "rdpsitw",
url: "https://cdn.jsdelivr.net/gh/rdpsitw/rjtt-t1@main/RJTTforexport.glb",
lat: 35.548851,
lon: 139.784042,
alt: -2.36,
heading: 0.0,
scale: 1.0,
mode: "absolute",
loadRadius: 25000
},
{
name: "RJTT Haneda Tower",
country: "JP",
by: "rdpsitw",
url: "https://cdn.jsdelivr.net/gh/rdpsitw/rjtt-t1@main/RJTTtower3.glb",
lat: 35.551730,
lon: 139.783958,
alt: -2.36,
heading: 0.0,
scale: 1.0,
mode: "absolute",
loadRadius: 25000
},

/* ---- Shanghai Pudong (ZSPD) ---- */
{
name: "ZSPD Shanghai Pudong Terminal 1",
country: "CN",
by: "rdpsitw",
url: "https://cdn.jsdelivr.net/gh/rdpsitw/zspd-t1@main/Untitled1.glb",
lat: 31.151350,
lon: 121.797810,
alt: 3.7,
heading: 0.0,
scale: 1.0,
mode: "absolute",
loadRadius: 20000
},
{
name: "ZSPD Shanghai Pudong Tower",
country: "CN",
by: "rdpsitw",
url: "https://cdn.jsdelivr.net/gh/rdpsitw/zspd-t1@main/tower.glb",
lat: 31.143736,
lon: 121.802243,
alt: 3.5,
heading: 0.0,
scale: 1.0,
mode: "absolute",
loadRadius: 20000
},

/* ---- Beijing Capital (ZBAA) ---- */
{
name: "ZBAA Beijing Capital West Tower",
country: "CN",
by: "rdpsitw",
url: "https://cdn.jsdelivr.net/gh/rdpsitw/place-to-put-models@main/ZBAAWtower.glb",
lat: 40.080241,
lon: 116.585233,
alt: 95.0,
heading: 64.1,
scale: 4.0,
mode: "absolute",
loadRadius: 20000
},

      /* ---- Los Angeles International (KLAX) ---- */
        {
            name: "KLAX Tower",
            url: "https://cdn.jsdelivr.net/gh/rdpsitw/place-to-put-models@main/KLAXtower.glb",
            lat: 33.943990,
            lon: -118.404280,
            alt: 43.38,
            heading: 82.4,
            scale: 2.3,
            mode: "absolute",
            loadRadius: 20000
       },
      
/* ---- Dubai International (OMDB) ---- */
{
name: "OMDB Dubai International Airport",
country: "AE",
by: "Spikz (GeoFS 3D Buildings addon)",
url: "https://cdn.jsdelivr.net/gh/TotallyRealElonMusk/GeoFS-3D-Buildings@main/3D%20models/dxbgeofs6.5.glb",
lat: 25.2532,
lon: 55.3595,
alt: 1.950,
heading: 121.5,
scale: 1.26,
mode: "absolute",
loadRadius: 25000,
mapIcon: { key: "omdb", e: [-1945.9, 2375.1], n: [-1371.7, 1582.8] }
}
];

/* ================= DEFAULT-BUILDING REMOVER =================
      GeoFS loads its default buildings as map-tile files named {zoom}_{x}_{y}.glb. Tiles listed in a model's
      `hideTiles` are not loaded, which hides every default building inside them. This runs at document-start so it
      is in place before GeoFS asks for any tile.
      To see which building tiles GeoFS requests (and which are blocked), run this once in the browser console and
      reload GeoFS:   localStorage.setItem("geoports-debug-tiles", "1")
      To turn it off:  localStorage.removeItem("geoports-debug-tiles") */
const DEBUG_TILES = (function () {
try { return localStorage.getItem("geoports-debug-tiles") === "1"; } catch (e) { return false; }
})();
const TILE_RE = /\/buildings\/(\d+)_(\d+)_(\d+)\.glb/;
const blockedTiles = new Set();
MODELS.forEach(function (m) {
(m.hideTiles || []).forEach(function (t) { blockedTiles.add(t); });
});

function urlOf(input) {
try {
if (typeof input === "string") return input;
if (input && typeof input.url === "string") return input.url;   // Request object
if (input && typeof input.href === "string") return input.href; // URL object
return String(input);
} catch (e) { return ""; }
}

function isBlocked(url) {
const m = TILE_RE.exec(url);
if (!m || /jsdelivr/.test(url)) return false;
const key = m[1] + "_" + m[2] + "_" + m[3];
const blocked = blockedTiles.has(key);
if (DEBUG_TILES) console.log(LOG, "building tile " + key + (blocked ? " BLOCKED" : " allowed"));
return blocked;
}

if (blockedTiles.size > 0 || DEBUG_TILES) {
const origFetch = window.fetch;
if (typeof origFetch === "function") {
window.fetch = function (input) {
if (isBlocked(urlOf(input))) {
return Promise.reject(new TypeError("Request blocked by Geo-ports"));
}
return origFetch.apply(this, arguments);
};
}

const origOpen = XMLHttpRequest.prototype.open;
const origSend = XMLHttpRequest.prototype.send;
XMLHttpRequest.prototype.open = function (method, url) {
this.__geoportsBlocked = isBlocked(urlOf(url));
return origOpen.apply(this, arguments);
};
XMLHttpRequest.prototype.send = function () {
if (this.__geoportsBlocked) {
const xhr = this;
setTimeout(function () {
xhr.dispatchEvent(new ProgressEvent("error"));
xhr.dispatchEvent(new ProgressEvent("loadend"));
}, 0);
return;
}
return origSend.apply(this, arguments);
};
console.log(LOG, "default-building remover active: " + blockedTiles.size + " tile(s) blocked");
}

/* ================= MODEL LOADER ================= */
let viewer = null;
const state = MODELS.map(function (m) { return { cfg: m, entity: null, pos: null }; });

const waiter = setInterval(function () {
const v = window.geofs && geofs.api && geofs.api.viewer;
if (v && typeof Cesium !== "undefined") {
clearInterval(waiter);
viewer = v;
setTimeout(start, 2000);
}
}, 1000);

function start() {
state.forEach(function (s) {
s.pos = Cesium.Cartesian3.fromDegrees(s.cfg.lon, s.cfg.lat, s.cfg.alt);
});
console.log(LOG, "ready, " + state.length + " model(s) registered");
update();
setInterval(update, CHECK_EVERY_MS);
}

function heightRef(mode) {
const H = Cesium.HeightReference;
if (mode === "clamp") return H.CLAMP_TO_GROUND;
if (mode === "relative") return H.RELATIVE_TO_GROUND;
return H.NONE;
}

function toUri(url) {
try { return encodeURI(decodeURI(url)); } catch (e) { return url; }
}

function addModel(s) {
const c = s.cfg;
s.entity = viewer.entities.add({
name: c.name,
position: s.pos,
orientation: Cesium.Transforms.headingPitchRollQuaternion(
s.pos, new Cesium.HeadingPitchRoll(Cesium.Math.toRadians(c.heading), 0, 0)),
model: {
uri: toUri(c.url),
scale: c.scale,
heightReference: heightRef(c.mode)
}
});
console.log(LOG, "loaded " + c.name);
}

function removeModel(s) {
viewer.entities.remove(s.entity);
s.entity = null;
console.log(LOG, "unloaded " + s.cfg.name);
}

function update() {
try {
const cam = viewer.camera.positionWC;
const wanted = [];
state.forEach(function (s) {
const radius = s.cfg.loadRadius || 30000;
const d = Cesium.Cartesian3.distance(cam, s.pos);
if (s.entity && d > radius * UNLOAD_FACTOR) removeModel(s);
else if (!s.entity && d < radius) wanted.push({ s: s, d: d });
});
// load the nearest ones first, a few per check
wanted.sort(function (a, b) { return a.d - b.d; });
wanted.slice(0, MAX_LOADS_PER_CHECK).forEach(function (w) { addModel(w.s); });
} catch (err) {
console.warn(LOG, "update failed", err);
}
}

/* ================= NAV MAP MARKERS =================
      Marks every model on the GeoFS nav map: a blue dot, and, where a model has a mapIcon, its blue top-down shape.
      Click either one to see the model name, the country flag and the contributor in a white box.
      An icon is a transparent PNG of the model seen from above with NORTH UP (turn it for the model's heading first).
      mapIcon: { key, e: [west, east], n: [south, north] } = the icon's edges in metres from the model's lat/lon.
      If the nav map is not found, the console says so (look for "[Geo-ports] nav map"). */
const NAV_COLOR = "#1f6feb";
// Top-down icons fade out as you zoom in so they don't cover the map: fully visible up to
// ICON_FADE_START, gone (and not clickable) from ICON_FADE_END. The blue dots always stay.
const ICON_FADE_START = 14;
const ICON_FADE_END = 16;
const ICONS = {
blr_t1: "data:image/png;base64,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",
omdb: "data:image/png;base64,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",
vhhh_t1: "data:image/png;base64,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",
delhi_atc: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAABvBAMAAABbb5L7AAAAMFBMVEUbOFUbOFUbOFUbOFUbOFUbOFUbOFUbOFUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAha/poAAAAEHRSTlP+AH5ItoLBPAAAAAAAAAAAkGwVnQAAAwxJREFUeNq92j1v01AUBuDXx6ZSASm2WBmC0rWq6cjQBHVGYmRBIPG7WPoDEH8AKcwgVImBDkhYDFmCAlW3qlCGJI4/7se5H8d3TCM9Pa99ruN7b1LAd4xO3zG/SfAfb48HQPDhODKSlf4KFzlYzv1rYSKTTyGJ8ZDJ56DrwkKmSqNkKwmjT0aV+e+nX4IroaMq9E62InQ4D+4XG5IwDKtiuSbZktlHxutiriRZRplhjMhkFWceI78WdFMMyAMnw6Tokel355k/d727bG2uHI/+uFRib3Pl+JE7IMRqQbaijIvdgszEKKgFmbUokIMVEFch/pPWX6GwNucpxHrSBiqdu8urBa33WKsSmkYyOrVQqwXfAxIKuT5pfZTdNQlpc8t1oShtbqmFPJ60bGXWjiv9BYnxuGpWcl/EwHkzrr1KBkmbyK2MgZtxA7krhGzyIsm0tnmRZFrATV4jYmkBiy0il9YmJBJNC7jON8gTQQSLzbTyWxLZuwdQ3ZaCeRHwUBTBAqB6FhO8v0g4LeA6B0mnBfwECoiPglJ5pNyu9UiOAeoYbMzkiQy5PJIMc3cV4nllBUlPXcDLAeYu5EAhnRcVhfxU/2qAJyNyIN3H7QvJWuhi/WslF04LBOBMOC2k+wAE86KL7W/hXDatNXImm9Y6Lrm80m+7Ny2xvE4ar9jJSggpmi+mrwd4+5XK66S1IkFRV4jqJhm1Kvn3dSZn1As4Akpt7Jaiois7o7FyF1lpGM3lwahK02gtdEZUsiNokHhKdlhpkVhKx+guo0dRukZvrT6C0jP6uw7BSt9Q7J8EKgpDtRMUpKgM5Z5WgKI01FuA3ora0OwzeioaI+q2rM7QbzBfjp2RZ7r/y3B8wbUWze4yjPvxjrXoDePJAifFYJjPSDgoJsNy2oOtGA3b4RimYjasJ3BYisWwnyViKDaDcSrKqlgNziEyi2I3WIfI1r1/Z/y39WG5mgPAU8ZLGgvBqAKSXEVbT6kx49IlVnIN7hHFy+f9z865Bvuw5UdVLUyDf2z0qux99IZp4D/2EcCE0B0v2gAAAABJRU5ErkJggg==",
blr_atc: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADIBAMAAABfdrOtAAAAMFBMVEUbOFUbOFUbOFUbOFUbOFUbOFUbOFUbOFUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAha/poAAAAEHRSTlP+AEh7tobAPgAAAAAAAAAACCarRAAABJ5JREFUeNrtnE+P00YYh39+J4GGkjQpPZYSBKeWRS4XekEN5Qus2ltPe+F79dTzfgP2DtJSVHGh0gYhoSKxrKkQJBsn7mFtK47H9tgzvwitPKdsotWz7zzvO3+8mfFGMG2dyWI//eFh8CQw/k3PEPLNC82bP07NflnM/pSfdQwc3nEYyY0nhR/9+sgNRHYOykxdDRx0143jMgbCo/vWkZSHcda63wZWkVw5rmZgcTSxieTKP4aVUJ7M4oSBw3FTiDmjgiJuGOUUccQopYgrBnA4qZtdcozarbD4CyLpNGAgfDXUf6B62viaMIDVh4s1IhmgWQt9cyfqLZq264FpJLcaM/DStLvUQXPIamgmvqH1uOncizvrxe7z4r13VhB0+gaR3LZjIHxfDbGxXuR+U7yd9QL34tR6gfsN8Ra1XlL34qzWS+o+G4kcu4FgVBJJ3xEDfnEkF964gmQrMhNJ5IqBcFgI+d4ZJKt+vbucad9ULwztm+rXIrEdfovVr0WycslAONZCfKcQ/KWD2I/xhSO+uB62dFmcineavxtZLJT83ZCcROJu2NJksTgfttayeG8D8jsBgmADEjAgf2adMJQAF77MRMJQApzuZSAUJakEISpJpZw54ShJpQhRSSpFmEoSDcJUkkjxRkQliRRhKkmkCFVJLEKoSmIp3oipJJYiVCWxFAFwiQhBEEN8JuSP2MkJE6IGgAAekwHvrLsUFRKeQRZUCMaAAEMuZAgIObmAA8AbcZMLUAMIObkADxBycgEhIOzkAsYQdnIBQwg7uYADCHPGSs2P2Ax0RyJ0yALi0SEYSsiH+OqLGR3S4ysBxtjlQ7xtRIIW8tm17vnpLoVzUicKbWtb29rWtnPeuu2SqF7b20IgCv9ugTJuxddZE83o+3jcV+DvGUdb2TNuZfer+h/pkLks6YwOJKJDIgh/I7+CYLqNiqdDdqF6HXZ6zWcCuvkA4viLN5plBCDAhAtZAgL249QIELDTaxdQPZDTaz6DgJ1eASAgp1c3nuMn5OSCgJxeUQyZkpMLqgeoT0TImzgSpnmVLu585oyVQIhSfMROmFLmaSQrrpJ4we1TlcSQKVVJ/L16mpT5WiQrqpJkE+QzlSSQKVNJctaBJGWeiWTFVJJuTH2ikhQyJSpJz590P/KUpJGEhIleci+eu4dcy0Hc/ze7E+Qgp2PXkHv5fsN/hKVjDhK5DmWsgeCDY8hUB+E9Nmgf2baQFnL+Idqxy/Uu+Gn6Knck1/5IWP5Mbq67opu2kJ38+it3TPrTT3bLI5mZiP/b0fKhFLK0Wk3+onm+oTuEb+O+0zesE5vZ/p524a27GOH0blP36sS44qPG7r+rMawsd91ZR/GNGNeeNmEcFnRiT//++wYlKSd1R+FntYfL7le1h/qoLkVdbjCf1KSoQaNJqxaljFE6M9aglDLKp19jSndgMcdHz4yq8sHl8s8rL6TSXtyVHXh3qkqqcrXy9uuKYB70K8vW5P6um49twigZVtbbu0s/vC746LfXgYEzwzvV9DdsVd6pVQ8C7zqu7mddDI+ODKvIq3NCoDPBYh/Aw2D5qM6Q8z8kFfuWg+BVbwAAAABJRU5ErkJggg==",
blr_cargo: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAYYAAAGkBAMAAADHyp/rAAAAMFBMVEUbOFUbOFUbOFUbOFUbOFUbOFUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAJsZtAAAAEHRSTlP+AH6DRboAAAAAAAAAAAAAlIDeZgAAAhJJREFUeNrt2sFNwzAUBuDntFdovQAIJoAuACOzDwc6QeMJCIdya1WJykpq871LlERy8tn+k4OdcvxWOkStGjYXb4/VHhQ5ImKI9ouBgaFXQ6rXaJoZkXN+72AcCoNMMzAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAw1KtVB4Zvc4mBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgeF/G9Z1m9tFmZ3wWNnwtcAwjPLAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMAwt2HbgaE0bljn2D7sqzX3FGWavUtS/ZHdtJ/pFO0bJt9WBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBoaFDPZgXdVrz9UNZXZDlgcGBgYGhtNaL/v4t48zr3TX1j9uPHNtdd/+XJpkmoGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGB4UKlDgx/XhddeH36dR8Rafg8nu2ixBUb0W5iH1k6HI+54TykDjI9dWDwf2BgYLhVw0sHhsIgDwwMDAwMDLdXP1aCIlKZJVanAAAAAElFTkSuQmCC"
};

let navMap = null;
let navDone = false;

// Catch the nav map when GeoFS creates it (Leaflet's own init hook), whenever Leaflet shows up.
(function () {
function install(Lx) {
try {
if (Lx && Lx.Map && Lx.Map.addInitHook && !Lx.__geoportsHooked) {
Lx.__geoportsHooked = true;
Lx.Map.addInitHook(function () { if (!navMap) navMap = this; });
}
} catch (e) {}
}
try {
let cur = window.L;
if (cur) { install(cur); }
else {
Object.defineProperty(window, "L", {
configurable: true,
get: function () { return cur; },
set: function (v) { cur = v; install(v); }
});
}
} catch (e) {}
})();

// Fallback for a map that already existed before the hook was in place.
function scanForMap() {
const Lx = window.L;
if (!Lx || !Lx.Map) return null;
const roots = [window.geofs, window.ui, window.geofs && geofs.map, window.ui && ui.map];
for (let i = 0; i < roots.length; i++) {
const o = roots[i];
if (!o) continue;
if (o instanceof Lx.Map) return o;
try {
for (const k of Object.keys(o)) {
if (o[k] instanceof Lx.Map) return o[k];
}
} catch (e) {}
}
return null;
}

function esc(t) {
return String(t).replace(/[&<>"]/g, function (ch) {
return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch];
});
}

function popupHtml(c) {
const flag = c.country
? '<img src="https://flagcdn.com/w40/' + esc(c.country.toLowerCase()) + '.png" alt="' + esc(c.country) +
'" style="height:14px;vertical-align:middle;border:1px solid #ccc;margin-right:6px">'
: "";
return '<div style="color:#111;font:13px/1.5 sans-serif"><b>' + esc(c.name) + '</b>' +
'<div style="border-top:1px solid #cfcfcf;margin:6px 0"></div>' +
flag + '<span>' + esc(c.by || "") + '</span></div>';
}

function buildNav(Lx, map) {
const group = Lx.layerGroup();
const overlays = [];
const mLat = 111320;
state.forEach(function (s) {
const c = s.cfg;
const html = popupHtml(c);
const ic = c.mapIcon && ICONS[c.mapIcon.key];
if (ic) {
const mLon = mLat * Math.cos(c.lat * Math.PI / 180);
const west = c.lon + c.mapIcon.e[0] / mLon;
const east = c.lon + c.mapIcon.e[1] / mLon;
const south = c.lat + c.mapIcon.n[0] / mLat;
const north = c.lat + c.mapIcon.n[1] / mLat;
const ov = Lx.imageOverlay(ic, [[south, west], [north, east]], { interactive: true, zIndex: 450 });
ov.bindPopup(html).addTo(group);
overlays.push(ov);
}
Lx.circleMarker([c.lat, c.lon], {
radius: 5, color: "#ffffff", weight: 2, fillColor: NAV_COLOR, fillOpacity: 1
}).bindPopup(html).addTo(group);
});
function fade() {
try {
const t = Math.min(1, Math.max(0, (map.getZoom() - ICON_FADE_START) / (ICON_FADE_END - ICON_FADE_START)));
overlays.forEach(function (ov) {
ov.setOpacity(1 - t);
const el = ov.getElement && ov.getElement();
if (el) el.style.pointerEvents = t > 0.95 ? "none" : "";
});
} catch (e) {}
}
group.addTo(map);
fade();
map.on("zoomend", fade);
console.log(LOG, "nav map: " + state.length + " model(s) marked");
}

setInterval(function () {
if (navDone) return;
try {
const Lx = window.L;
if (!Lx) return;
const map = navMap || scanForMap();
if (!map) return;
navMap = map;
navDone = true;
buildNav(Lx, map);
} catch (err) {
navDone = true;
console.warn(LOG, "nav map failed", err);
}
}, 3000);

})();
