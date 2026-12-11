#!/usr/bin/env node
/* Quick structural audit for the VYRO static site. */
"use strict";

const fs = require("fs");
const path = require("path");

const root = process.argv[2] || process.cwd();
const htmlFiles = fs.readdirSync(root).filter((f) => f.endsWith(".html"));

const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

let problems = 0;
const fail = (file, message) => {
    problems++;
    console.log(`  [FAIL] ${file}: ${message}`);
};

const idCache = {};
const anchorTargets = {};

for (const file of htmlFiles) {
    const html = read(file);
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
    const seen = new Map();
    for (const id of ids) seen.set(id, (seen.get(id) || 0) + 1);
    for (const [id, count] of seen) {
        if (count > 1) fail(file, `duplicate id "${id}" x${count}`);
    }
    idCache[file] = new Set(ids);

    anchorTargets[file] = {
        internalAnchors: [...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]),
        crossAnchors: [...html.matchAll(/href="([\w-]+\.html)#([^"]+)"/g)].map((m) => ({ page: m[1], anchor: m[2] })),
        pageLinks: [...html.matchAll(/href="([\w.-]+\.html)"/g)].map((m) => m[1]),
    };

    if (!/<main[\s>]/.test(html)) fail(file, "missing <main> landmark");
    if (!/skip-link/.test(html)) fail(file, "missing skip link");
    const h1s = [...html.matchAll(/<h1[\s>]/g)].length;
    if (h1s !== 1) fail(file, `expected exactly one <h1>, found ${h1s}`);
    if (!/<title>[^<]{10,}<\/title>/s.test(html)) fail(file, "missing or short <title>");
    if (!/name="description"/.test(html)) fail(file, "missing meta description");
    if (!/<html lang="en"/.test(html)) fail(file, "missing lang attribute");
}

for (const file of htmlFiles) {
    const { internalAnchors, crossAnchors, pageLinks } = anchorTargets[file];

    for (const anchor of internalAnchors) {
        if (!idCache[file].has(anchor)) fail(file, `#${anchor} has no matching id on the page`);
    }
    for (const { page, anchor } of crossAnchors) {
        if (!idCache[page]) fail(file, `links to missing page ${page}`);
        else if (!idCache[page].has(anchor)) fail(file, `${page}#${anchor} has no matching id`);
    }
    for (const page of pageLinks) {
        if (!htmlFiles.includes(page)) fail(file, `links to missing page ${page}`);
    }
}

console.log(problems === 0 ? "\nAll structural checks passed." : `\n${problems} problem(s) found.`);
process.exit(problems === 0 ? 0 : 1);
