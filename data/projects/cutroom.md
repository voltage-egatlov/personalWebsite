---
title: "Cutroom"
slug: "cutroom"
date: "2026-12-25"
tags: ["Coding"]
description: "A Mac video editor where Claude makes the first cut, a human drags the timing right, and Claude finishes the rest"
---

Claude can edit a short video from a transcript, but telling it to "start that clip a third of a second later" takes longer than dragging the clip. Cutroom splits the job along that line. Drop in raw footage and Claude picks the takes and makes a rough cut of the speech; the timeline is then for reordering, trimming, and captions by hand; then one Polish button hands it back to Claude for b-roll, pictures, music, and the final render. It's a native SwiftUI and AVFoundation app sitting on top of a Python, ffmpeg, and Whisper pipeline, and it has no database: every edit is saved to the same plain JSON edit list the pipeline and Claude read, so nothing has to be exported or imported between them. Cuts play instantly from the source clips without rendering, trims snap to the pauses in speech, and Claude is not allowed to overwrite a caption that was fixed by hand. A review screen shows the finished video next to an automated quality report before anything can be scheduled, and nothing is posted without approval of the exact caption and time. Built for an audience of one, to make the videos for [7ejsinventory](/projects/7ejs-inventory).
