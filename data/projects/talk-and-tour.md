---
title: "Talk & Tour"
slug: "talk-and-tour"
date: "2026-08-30"
tags: ["Coding"]
description: "An iOS app for NYC apartment hunters that turns voice notes from tours into structured, on-device extracted data"
---

Touring apartments back-to-back in NYC means every unit blurs together by the third viewing, so Talk & Tour is built to replace scattered memory with a voice note and a structured record. During or after a tour, the user records a note, which Apple's Speech framework (`SFSpeechRecognizer`) transcribes fully on-device. A hybrid extraction pipeline then suggests values for fields like rent, bedrooms, pet policy, and broker contact. Apple's on-device Foundation Models framework (the ~3B-parameter Apple Intelligence model, iOS 26+) runs as the primary extractor. An independent rule-based matcher (`NSDataDetector` plus keyword matching) cross-checks it. A suggestion's confidence (verified/unverified/conflict) comes from whether the two agree rather than a self-reported model score. Nothing is ever written without the user explicitly accepting or rejecting it. The whole pipeline is built to cost nothing to run. Transcription, extraction, geocoding, commute-time calculation, and address autocomplete all use on-device or non-billed Apple frameworks, with no paid third-party AI/ML API anywhere in the loop. On devices without Apple Intelligence, it falls back to rule-based-only extraction. Beyond capture, there's a List/Map dashboard with MapKit pins and commute-time calculation against saved anchor locations. Apartments can be given gut-reaction ratings with pros/cons tags and compared side by side with an optional client-computed Match Score. Duplicate addresses get detected as well. Co-Search lets two people (partners, roommates) share one apartment database via Universal Link invites with real-time sync, and Supabase handles auth and sync behind all of it. All 5 MVP milestones are shipped, with 79/79 tests passing and 0 swiftlint violations, and it's in active TestFlight distribution.

**[View on GitHub](https://github.com/voltage-egatlov/ApartmentHelper)**
