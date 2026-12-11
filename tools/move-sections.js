#!/usr/bin/env node
/* One-time migration: move duplicated landing sections to their dedicated pages. */
"use strict";

const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const write = (f, s) => fs.writeFileSync(path.join(root, f), s, "utf8");

let index = read("index.html");

// Split index into top-level sections delimited by 4-space comments.
const markerRe = /^ {4}<!-- [^\r\n]+ -->\r?$/gm;
const markers = [...index.matchAll(markerRe)].map((m) => ({
    text: m[0].trim(),
    start: m.index,
}));

const sections = markers.map((marker, i) => ({
    marker: marker.text,
    start: marker.start,
    end: i + 1 < markers.length ? markers[i + 1].start : index.length,
}));

const MOVE = {
    "<!-- THE CORE STACK BLUEPRINT -->": "services.html",
    "<!-- VYRO CORE TELEMETRY & PERFORMANCE BENCHMARK SANDBOX -->": "services.html",
    "<!-- ARCHITECTURAL SYSTEM BLUEPRINTS -->": "services.html",
    "<!-- CLIENT PORTAL METRICS SIMULATOR -->": "services.html",
    "<!-- STRATEGIC PARTNERSHIP SLA RETAINER TIERS -->": "services.html",
    "<!-- INTERACTIVE TYPOGRAPHY & LAYOUT SPEC SHEET -->": "studio.html",
    "<!-- PILLARS OF DESIGN INTENT GRID -->": "studio.html",
    "<!-- INTERACTIVE BRIEF PLANNER -->": "contact.html",
};

const DROP = [
    "<!-- MANIFESTO & PHILOSOPHY -->",
    "<!-- SERVICES -->",
    "<!-- GALLERY WITH FILTER -->",
    "<!-- TIMELINE -->",
    "<!-- NUMERICAL STATS -->",
    "<!-- TEAM DIRECTORY GRID -->",
    "<!-- PREMIUM INVESTMENT TIERS -->",
    "<!-- DEEP CASE STUDY DETAILS SPOTLIGHT -->",
    "<!-- GLOBAL OFFICE ACTIVE CLOCKS -->",
    "<!-- FAQ ACCORDION -->",
    "<!-- DYNAMIC JOB BOARD / CAREERS -->",
    "<!-- NEWS & INTELLECTUAL THINKING (BLOG) -->",
    "<!-- CONTACT BRIEF BUILDER FORM -->",
    "<!-- SIDE-DRAWER CASE STUDY VIEWER -->",
    "<!-- Side-drawer backdrop overlay -->",
    "<!-- CAREER APPLICATION FORM MODAL -->",
];

// Insertion anchors in the target pages.
const INSERT_BEFORE = {
    "services.html": {
        "<!-- ENGAGEMENT TIERS -->": [
            "<!-- THE CORE STACK BLUEPRINT -->",
            "<!-- VYRO CORE TELEMETRY & PERFORMANCE BENCHMARK SANDBOX -->",
            "<!-- ARCHITECTURAL SYSTEM BLUEPRINTS -->",
            "<!-- CLIENT PORTAL METRICS SIMULATOR -->",
        ],
        "<!-- FAQ -->": ["<!-- STRATEGIC PARTNERSHIP SLA RETAINER TIERS -->"],
    },
    "studio.html": {
        "<!-- GLOBAL STUDIOS / CLOCKS -->": [
            "<!-- INTERACTIVE TYPOGRAPHY & LAYOUT SPEC SHEET -->",
            "<!-- PILLARS OF DESIGN INTENT GRID -->",
        ],
    },
    "contact.html": {
        "<!-- OFFICES -->": ["<!-- INTERACTIVE BRIEF PLANNER -->"],
    },
};

const moved = {};
const summary = { moved: [], dropped: [] };

// Cut sections from index in one forward pass, then rebuild.
const ranges = [];
{
    const ms = [...index.matchAll(markerRe)].map((m) => ({ text: m[0].trim(), start: m.index }));
    for (let i = 0; i < ms.length; i++) {
        const marker = ms[i].text;
        const action = MOVE[marker] ? "move" : DROP.includes(marker) ? "drop" : null;
        if (!action) continue;
        const end = i + 1 < ms.length ? ms[i + 1].start : index.length;
        let block = index.slice(ms[i].start, end);
        // Never remove the closing </main> that belongs to the page skeleton.
        const mainClose = block.indexOf("</main>");
        let tail = "";
        if (mainClose !== -1) {
            tail = block.slice(mainClose);
            block = block.slice(0, mainClose);
        }
        if (action === "move") {
            moved[marker] = block.replace(/\r\n$/, "");
            summary.moved.push(`${marker} -> ${MOVE[marker]}`);
        } else {
            summary.dropped.push(marker);
        }
        ranges.push({ start: ms[i].start, end: ms[i].start + block.length, tail });
    }
}
for (const range of ranges.reverse()) {
    index = index.slice(0, range.start) + range.tail + index.slice(range.end);
}
write("index.html", index);

// Insert moved blocks into the target pages.
for (const [file, anchors] of Object.entries(INSERT_BEFORE)) {
    let html = read(file);
    const isCRLF = html.includes("\r\n");
    for (const [anchor, markersToInsert] of Object.entries(anchors)) {
        const anchorPos = html.indexOf(anchor);
        if (anchorPos === -1) throw new Error(`Anchor not found in ${file}: ${anchor}`);
        const lineStart = html.lastIndexOf("\n", anchorPos) + 1;
        let payload = "";
        for (const marker of markersToInsert) {
            if (!moved[marker]) throw new Error(`Missing moved block: ${marker}`);
            payload += moved[marker] + "\n\n";
        }
        if (isCRLF) payload = payload.replace(/\r?\n/g, "\r\n");
        html = html.slice(0, lineStart) + payload + html.slice(lineStart);
    }
    write(file, html);
}

console.log(JSON.stringify(summary, null, 2));
