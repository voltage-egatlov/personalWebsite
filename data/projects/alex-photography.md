---
title: "Alex Photography Portfolio"
slug: "alex-photography"
date: "2026-08-18"
tags: ["Coding"]
description: "A custom Next.js portfolio site for a photographer friend, with an algorithm that auto-places the homepage caption to avoid clashing with the hero photo"
---

A photographer's portfolio shouldn't look like a template with their name swapped in, so this is a custom site built for Alex, a photographer. It covers Home, Photo, Prints, and About sections, all backed by Supabase (Postgres + Storage) rather than hardcoded. A single-person portfolio doesn't need a full login system, so a passcode-gated `/admin` handles uploading, reordering, deleting, and marking photos as the home hero, plus editing About's copy and contact details. The interesting piece is `caption-placement.ts`. The homepage renders a red name caption over whichever photo is marked as hero, and the site works out which corner is actually safe to put it in. The hero photo displays with `object-fit: cover`, so what's visible is a crop of the source image centered on a focal point. That crop is a different shape on a phone than on a desktop window, so a corner that's clash-free on desktop can land right on the subject on mobile. The algorithm reproduces the browser's cover-and-object-position cropping math to compute the visible region separately for a representative desktop and mobile aspect ratio. It then downsizes the source photo via `sharp` to an 80x80 grid and scores each of the four candidate corners. Corners are scored on WCAG-style contrast ratio against the caption's actual text color. A separate same-hue clash penalty applies too, because a red caption over red pants can pass a luminance contrast check and still be unreadable. Busyness is measured by pixel-luminance variance, where a flat sky scores near zero and a cluttered corner scores high. The best corner wins, results are cached per photo id, and a default corner takes over if the fetch or decode ever fails.

**[View Live Site](https://alexandranikita.com)**, or **[View on GitHub](https://github.com/voltage-egatlov/AlexPersonalWebsite)**
