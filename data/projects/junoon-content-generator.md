---
title: "Junoon Content Generator"
slug: "junoon-content-generator"
date: "2026-05-29"
tags: ["Coding"]
description: "A multi-agent Claude pipeline that turns a plain-English brief into brand-aligned Instagram carousel PNGs for Junoon Wellness"
---

Junoon Wellness needed a steady stream of on-brand Instagram carousels without someone re-deriving the brand from scratch every time. This pipeline takes a plain-English request, like "a 7-slide carousel about morning protein for South Asians," and gives back finished, ready-to-post PNG slides. It's a chain of three Claude Code agents. `junoon-orchestrator` parses the request and coordinates, and `junoon-copywriter` turns it into a structured JSON content brief. `junoon-designer` then injects that brief into a slide-rendering studio and exports the PNGs via Playwright. The renderer is a single self-contained HTML file holding every slide template, brand token, and export routine, and the designer agent always works on a fresh copy of it. Slide templates use a fixed vocabulary (hook, education, mindfulness, empathy, affirmation, call-to-action) arranged into a narrative arc. Brand fonts (Cormorant Garamond, DM Sans, DM Mono) and a full named color palette are baked in. Output comes in Instagram portrait, square, Reels, and landscape ratios. A later phase adds a style-brief workflow that reverse-engineers the visual DNA of a reference brand from screenshots and lets the studio re-color itself around it. It's an internal tool, so there's no live site to point to.

**[View on GitHub](https://github.com/voltage-egatlov/JunoonContentGenerator)**
