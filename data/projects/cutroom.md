---
title: "Cutroom"
slug: "cutroom"
date: "2026-12-25"
tags: ["Coding"]
description: "A Mac app for short vertical videos: you film, Claude makes the first cut, and you decide the rest"
---

Claude can edit a short video from a transcript, but telling it to "start that clip a third of a second later" takes longer than dragging the clip. Cutroom splits the work along that line. Drop in one or two long, messy takes and Claude picks the best version of each line and makes a rough cut. The timeline is then for trimming, reordering and fixing captions by hand, with trims that snap to the pauses in speech. One Polish button hands it back to Claude for b-roll, pictures, music and the final render, and a caption that was fixed by hand stays fixed. Setup asks how the videos should feel and saves the answer as two readable files, one for the look and one for the rules, which Claude follows on every cut. It's a native SwiftUI and AVFoundation app on top of a Python, ffmpeg and Whisper pipeline. There is no database: the app, the pipeline and Claude all work from the same JSON edit list. Transcription and editing happen on the Mac, so Claude only sees the transcript and still frames, and nothing gets posted until the caption and time are approved. It started as a tool for making the [7ejsinventory](/projects/7ejs-inventory) videos and is now a free download.

**[See the app page](/projects/cutroom/app)**, **[Download for Mac](https://github.com/voltage-egatlov/cutroom/releases/latest)**, or **[View on GitHub](https://github.com/voltage-egatlov/cutroom)**

![Choosing a caption style in Cutroom's setup, with a live preview](/images/cutroom/style.png)
