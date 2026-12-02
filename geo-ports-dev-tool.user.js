
// ==UserScript==
// @name         Geo-Ports Dev Tool
// @namespace    geo-ports-dev-tool
// @version      1.2.0
// @description  General-purpose Geo-Ports developer tool for testing .glb models and generating model configurations.
// @match        *://geo-fs.com/*
// @match        *://*.geo-fs.com/*
// @grant        none
// @author       The-Maharaja
// @run-at       document-idle
// @updateURL    https://raw.githubusercontent.com/The-Maharaja/Geo-Ports/main/geo-ports-dev-tool.user.js
// @downloadURL  https://raw.githubusercontent.com/The-Maharaja/Geo-Ports/main/geo-ports-dev-tool.user.js
// ==/UserScript==

(function () {
    "use strict";

    const LOG = "[Geo-Ports Dev Tool]";

    /* ================= STARTING CONFIGURATION =================
       Neutral starting configuration for all developers.

       ALTITUDE:
       - Absolute: metres above the reference ellipsoid.
       - Relative: metres above terrain.
       - Clamp: model sits on terrain.

       Coordinates: decimal degrees.
       Heading: degrees.
       Scale: multiplier.
    */

    const MODEL = {
        name: "New Model",
        url: "",
        lat: 0,
        lon: 0,
        alt: 0,
        heading: 0,
        scale: 1,
        mode: "absolute"
    };

    /* ================= STATE ================= */

    const cfg = Object.assign({}, MODEL);
    const home = Object.assign({}, MODEL);

    let viewer = null;
    let entity = null;
    let objectUrl = null;

    const waiter = setInterval(() => {
        const v = window.geofs && geofs.api && geofs.api.viewer;

        if (v && typeof Cesium !== "undefined") {
            clearInterval(waiter);
            viewer = v;
            setTimeout(start, 1500);
        }
    }, 1000);

    function start() {
        console.log(LOG, "GeoFS ready");
        buildGUI();
    }

    /* ================= MODEL ================= */

    function toUri(url) {
        try {
            return encodeURI(decodeURI(url.trim()));
        } catch (e) {
            return url.trim();
        }
    }

    function heightRef(mode) {
        const H = Cesium.HeightReference;

        if (mode === "clamp") return H.CLAMP_TO_GROUND;
        if (mode === "relative") return H.RELATIVE_TO_GROUND;

        return H.NONE;
    }

    function loadEntity(uri) {
        if (!uri) {
            alert("Enter a model URL or select a local .glb file first.");
            return;
        }

        const newEntity = viewer.entities.add({
            name: cfg.name || "Geo-Ports Model",
            model: {
                uri: uri,
                scale: cfg.scale
            }
        });

        if (entity) {
            viewer.entities.remove(entity);
        }

        entity = newEntity;
        applyModel();

        console.log(LOG, "Loaded model:", cfg.name);
    }

    function applyModel() {
        if (!entity || !entity.model) return;

        const pos = Cesium.Cartesian3.fromDegrees(
            cfg.lon,
            cfg.lat,
            cfg.alt
        );

        entity.position = new Cesium.ConstantPositionProperty(pos);

        entity.orientation = new Cesium.ConstantProperty(
            Cesium.Transforms.headingPitchRollQuaternion(
                pos,
                new Cesium.HeadingPitchRoll(
                    Cesium.Math.toRadians(cfg.heading),
                    0,
                    0
                )
            )
        );

        entity.model.scale = cfg.scale;
        entity.model.heightReference = heightRef(cfg.mode);
    }

    /* ================= GUI CONFIGURATION ================= */

    const FIELDS = [
        {
            key: "lat",
            label: "Latitude (°)",
            span: 0.02,
            step: 0.00001,
            dec: 6
        },
        {
            key: "lon",
            label: "Longitude (°)",
            span: 0.02,
            step: 0.00001,
            dec: 6
        },
        {
            key: "alt",
            label: "Altitude (metres)",
            span: 100,
            step: 0.01,
            dec: 2
        },
        {
            key: "heading",
            label: "Heading (°)",
            min: 0,
            max: 360,
            step: 0.1,
            dec: 1
        },
        {
            key: "scale",
            label: "Scale (x)",
            min: 0.001,
            max: 10,
            step: 0.001,
            dec: 3
        }
    ];

    const controls = [];

    let outputBox;
    let nameInput;
    let urlInput;
    let modeSelect;
    let panel;

    function el(tag, props, children) {
        const node = document.createElement(tag);

        Object.assign(node, props || {});

        (children || []).forEach(child => {
            node.appendChild(child);
        });

        return node;
    }

    function rangeFor(f) {
        if (f.span !== undefined) {
            const min = f.min !== undefined
                ? Math.max(f.min, home[f.key] - f.span)
                : home[f.key] - f.span;

            return {
                min: min,
                max: home[f.key] + f.span
            };
        }

        return {
            min: f.min,
            max: f.max
        };
    }

    /* ================= BUILD GUI ================= */

    function buildGUI() {
        document.head.appendChild(el("style", {
            textContent: `
                #gdt-panel {
                    position: fixed;
                    top: 60px;
                    right: 10px;
                    width: 340px;
                    max-height: 85vh;
                    overflow-y: auto;
                    padding: 12px;
                    background: rgba(0,0,0,.88);
                    color: #fff;
                    font: 13px Arial,sans-serif;
                    border-radius: 8px;
                    box-shadow: 0 4px 12px rgba(0,0,0,.5);
                    z-index: 999999;
                    display: none;
                }

                #gdt-panel .h {
                    cursor: move;
                    font-weight: bold;
                    padding-bottom: 6px;
                    margin-bottom: 8px;
                    border-bottom: 1px solid #444;
                }

                #gdt-panel .r {
                    margin-bottom: 8px;
                }

                #gdt-panel .l {
                    display: flex;
                    gap: 6px;
                    align-items: center;
                }

                #gdt-panel input[type=range] {
                    flex: 1;
                    min-width: 0;
                }

                #gdt-panel input[type=number] {
                    width: 105px;
                    background: #222;
                    color: #fff;
                    border: 1px solid #555;
                    border-radius: 3px;
                    padding: 2px 4px;
                }

                #gdt-panel input[type=text],
                #gdt-panel select {
                    width: 100%;
                    box-sizing: border-box;
                    background: #222;
                    color: #fff;
                    border: 1px solid #555;
                    border-radius: 3px;
                    padding: 5px;
                }

                #gdt-panel input[type=file] {
                    width: 100%;
                    margin-top: 5px;
                }

                #gdt-panel textarea {
                    width: 100%;
                    height: 140px;
                    box-sizing: border-box;
                    background: #222;
                    color: #ccf;
                    border: none;
                    padding: 5px;
                    font-size: 11px;
                }

                #gdt-panel button {
                    width: 100%;
                    margin-top: 5px;
                    background: #007bff;
                    color: #fff;
                    border: none;
                    padding: 7px;
                    border-radius: 3px;
                    cursor: pointer;
                }

                #gdt-panel button.alt {
                    background: #555;
                }

                #gdt-toggle {
                    position: fixed;
                    top: 10px;
                    right: 10px;
                    z-index: 999999;
                    cursor: pointer;
                    padding: 3px 10px;
                    line-height: 25px;
                    background: rgba(50,50,50,.85);
                    color: #fff;
                    border-radius: 12px;
                    font: bold 13px Arial,sans-serif;
                    user-select: none;
                }
            `
        }));

        panel = el("div", {
            id: "gdt-panel"
        });

        const head = el("div", {
            className: "h",
            textContent: "Geo-Ports Dev Tool"
        });

        panel.appendChild(head);

        /* Name and URL */

        nameInput = el("input", {
            type: "text",
            value: cfg.name,
            placeholder: "Model name"
        });

        nameInput.addEventListener("input", () => {
            cfg.name = nameInput.value;
            refreshOutput();
        });

        urlInput = el("input", {
            type: "text",
            value: cfg.url,
            placeholder: "https://example.com/model.glb"
        });

        urlInput.addEventListener("input", () => {
            cfg.url = urlInput.value;
            refreshOutput();
        });

        const loadBtn = el("button", {
            textContent: "Load Model URL"
        });

        loadBtn.addEventListener("click", () => {
            cfg.url = urlInput.value.trim();
            loadEntity(toUri(cfg.url));
        });

        panel.appendChild(el("div", {
            className: "r"
        }, [
            el("div", {
                textContent: "Model Name"
            }),
            nameInput,

            el("div", {
                textContent: "Model URL (.glb)",
                style: "margin-top:6px"
            }),
            urlInput,
            loadBtn
        ]));

        /* Local file */

        const fileInput = el("input", {
            type: "file",
            accept: ".glb,model/gltf-binary"
        });

        fileInput.addEventListener("change", () => {
            const file = fileInput.files && fileInput.files[0];

            if (!file) return;

            if (objectUrl) {
                URL.revokeObjectURL(objectUrl);
            }

            objectUrl = URL.createObjectURL(file);

            cfg.url = file.name;
            urlInput.value = file.name;

            refreshOutput();
            loadEntity(objectUrl);
        });

        panel.appendChild(el("div", {
            className: "r"
        }, [
            el("div", {
                textContent: "Or select a local .glb file"
            }),
            fileInput
        ]));

        /* Sliders and number inputs */

        FIELDS.forEach(f => {
            const range = el("input", {
                type: "range"
            });

            const num = el("input", {
                type: "number",
                step: String(f.step)
            });

            const onChange = value => {
                if (!Number.isFinite(value)) return;

                cfg[f.key] = value;

                applyModel();
                syncControls(f.key);
            };

            range.addEventListener("input", () => {
                onChange(parseFloat(range.value));
            });

            num.addEventListener("change", () => {
                onChange(parseFloat(num.value));
            });

            controls.push({
                f: f,
                range: range,
                num: num
            });

            panel.appendChild(el("div", {
                className: "r"
            }, [
                el("div", {
                    textContent: f.label
                }),
                el("div", {
                    className: "l"
                }, [
                    range,
                    num
                ])
            ]));
        });

        /* Height mode */

        modeSelect = el("select");

        [
            ["absolute", "Absolute altitude"],
            ["relative", "Relative to terrain"],
            ["clamp", "Clamp to terrain"]
        ].forEach(([value, label]) => {
            modeSelect.appendChild(el("option", {
                value: value,
                textContent: label
            }));
        });

        modeSelect.value = cfg.mode;

        modeSelect.addEventListener("change", () => {
            cfg.mode = modeSelect.value;
            applyModel();
            refreshOutput();
        });

        panel.appendChild(el("div", {
            className: "r"
        }, [
            el("div", {
                textContent: "Height Mode"
            }),
            modeSelect
        ]));

        /* Output and buttons */

        outputBox = el("textarea", {
            readOnly: true
        });

        const copyBtn = el("button", {
            textContent: "Copy Config for Geo-Ports"
        });

        copyBtn.addEventListener("click", copyConfig);

        const recentreBtn = el("button", {
            textContent: "Re-centre Sliders on Current Values",
            className: "alt"
        });

        recentreBtn.addEventListener("click", () => {
            Object.assign(home, cfg);
            syncControls();
        });

        const resetBtn = el("button", {
            textContent: "Reset Configuration",
            className: "alt"
        });

        resetBtn.addEventListener("click", () => {
            Object.assign(cfg, MODEL);
            Object.assign(home, MODEL);

            nameInput.value = cfg.name;
            urlInput.value = cfg.url;
            modeSelect.value = cfg.mode;

            if (entity) {
                viewer.entities.remove(entity);
                entity = null;
            }

            syncControls();
        });

        panel.appendChild(el("div", {
            className: "r"
        }, [
            outputBox,
            copyBtn,
            recentreBtn,
            resetBtn
        ]));

        document.body.appendChild(panel);

        /* Toggle button */

        const toggle = el("div", {
            id: "gdt-toggle",
            textContent: "GEO-PORTS DEV"
        });

        toggle.addEventListener("click", () => {
            panel.style.display =
                panel.style.display === "block"
                    ? "none"
                    : "block";
        });

        document.body.appendChild(toggle);

        /* Prevent GeoFS keyboard shortcuts while typing */

        ["keydown", "keyup", "keypress"].forEach(type => {
            panel.addEventListener(type, event => {
                event.stopPropagation();
            });
        });

        makeDraggable(panel, head);

        syncControls();
    }

    /* ================= CONTROL SYNC ================= */

    function syncControls(skipKey) {
        controls.forEach(({ f, range, num }) => {
            const r = rangeFor(f);
            const value = cfg[f.key];

            range.min = String(Math.min(r.min, value));
            range.max = String(Math.max(r.max, value));
            range.step = String(f.step);

            if (
                f.key !== skipKey ||
                document.activeElement !== num
            ) {
                num.value = value.toFixed(f.dec);
            }

            range.value = String(value);
        });

        refreshOutput();
    }

    /* ================= CONFIG OUTPUT ================= */

    function refreshOutput() {
        if (!outputBox) return;

        outputBox.value =
`{
    name: "${cfg.name}",
    url: "${cfg.url}",
    lat: ${cfg.lat.toFixed(6)},
    lon: ${cfg.lon.toFixed(6)},
    alt: ${cfg.alt.toFixed(2)},
    heading: ${cfg.heading.toFixed(1)},
    scale: ${cfg.scale.toFixed(3)},
    mode: "${cfg.mode}"
}`;
    }

    function copyConfig() {
        const text = outputBox.value;

        const fallback = () => {
            outputBox.select();
            document.execCommand("copy");
        };

        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).catch(fallback);
        } else {
            fallback();
        }
    }

    /* ================= DRAGGABLE PANEL ================= */

    function makeDraggable(box, handle) {
        let dragging = false;
        let dx = 0;
        let dy = 0;

        handle.addEventListener("mousedown", event => {
            dragging = true;

            const rect = box.getBoundingClientRect();

            dx = event.clientX - rect.left;
            dy = event.clientY - rect.top;

            event.preventDefault();
        });

        document.addEventListener("mousemove", event => {
            if (!dragging) return;

            box.style.left = (event.clientX - dx) + "px";
            box.style.top = (event.clientY - dy) + "px";
            box.style.right = "auto";
        });

        document.addEventListener("mouseup", () => {
            dragging = false;
        });
    }

})();
