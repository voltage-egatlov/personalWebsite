---
title: "Folio"
slug: "folio"
date: "2026-10-05"
tags: ["Coding", "Design"]
description: "A Claude Code plugin that makes long terminal sessions readable, with a serif reader pane and plain-language change summaries"
---

Terminals force every character into the same-width grid, which is fine for code and miserable for reading several paragraphs of explanation. Folio is a Claude Code plugin that treats the output as something to be read. Replies get a sensible line length and paragraph indents, and a separate reader pane sets them in a serif typeface beside the terminal. Code diffs become short plain-language change cards, and long logs and pastes fold away. After a break, a "since you left" note sums up what happened in the meantime. It's written in TypeScript on top of Claude Code's own hooks, so the underlying tool runs unmodified and keeps all of its features.

**[View on GitHub](https://github.com/voltage-egatlov/Folio)** (with install instructions)
