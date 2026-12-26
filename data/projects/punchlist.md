---
title: "Punchlist"
slug: "punchlist"
date: "2026-12-10"
tags: ["Coding"]
description: "A Mac menu bar to-do list backed by a single Markdown file, for the steps an AI agent can't do for you"
---

Coding agents are good at finishing everything except the parts that need a human, like clicking a button in App Store Connect, rotating a key, or approving a payment. Those steps get mentioned once in a chat and are never seen again. Punchlist puts them in the Mac menu bar instead. The whole thing is one Markdown file, so a task can be ticked off in the app, edited by hand, or added and finished by Claude Code while it works. All three stay in sync because the app rereads the file every second or two. Tasks can wait on other tasks or on something outside the list. The number in the menu bar only counts what can actually be done right now, and each project marks its next step. It's a native Swift app in roughly 600 lines that opens from anywhere with a keyboard shortcut and installs with one line in Terminal. There is no account, sync service, or database, mostly because a text file was already all three.

**[View on GitHub](https://github.com/voltage-egatlov/Punchlist)**

![Punchlist open from the menu bar, showing three projects with next-up, blocked, and waiting tasks](/images/punchlist.png)
