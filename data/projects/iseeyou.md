---
title: "iseeyou"
slug: "iseeyou"
date: "2026-08-01"
tags: ["Coding", "Creative"]
description: "An article about surveillance that tracks you while you read it, then shows you what it saw"
---

Being tracked online is easy to ignore because nobody ever shows you the recording. iseeyou does. On the surface it's a researched article about Flock Safety's license plate readers; underneath, with consent asked for up front, the page follows how you move, scroll, and linger while you read. After about a minute it hands back a heatmap of your own behavior, compared against the average reader, as a card you can save or share. Built with Next.js and Postgres under the constraint that it can't become the thing it's criticizing: no accounts, no stored IP addresses, and no raw movement trails kept on the server. Averages are updated with Welford's algorithm, which folds each visit into a running total, so the per-visit summaries can be deleted after 48 hours.

**[View Live Site](https://iseeyou.tejchhabra.com)**
