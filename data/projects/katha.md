---
title: "Katha - Book Writing Platform"
slug: "katha"
date: "2026-02-24"
tags: ["Coding", "Design"]
description: "A cross-platform book writing app with a custom file format, Rust/WASM parser, and a word processor-style paginated editor"
---

Word processors are designed for documents, which makes them a poor fit for writing books. Katha is a cross-platform book editor built around a custom `.bk` plain-text file format and a Rust parser compiled to WebAssembly. A fully custom text engine (no `contenteditable`) flows text across fixed-height pages in a two-page spread layout. The parsing logic lives in a single Rust library shared across the web app (React + Vite, deployed to Vercel) and the desktop app (Tauri). That gives the file format one source of truth across platforms. Canvas API handles text measurement for pagination, and IndexedDB stores file handles for the File System Access API.

**[View Live Site](https://katha-omega.vercel.app/)**, or **[View on GitHub](https://github.com/voltage-egatlov/bookWriter)**
