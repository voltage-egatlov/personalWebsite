---
title: "UGtoSpotify - Playlist Converter"
slug: "ugtospotify"
date: "2024-11-16"
tags: ["Coding"]
description: "A web app that converts Ultimate Guitar playlists to Spotify playlists using OAuth and serverless functions"
---

Ultimate Guitar and Spotify don't talk to each other, which is annoying if you're learning songs and want to actually listen to them. UGtoSpotify bridges that gap: authenticate with Spotify, paste your Ultimate Guitar playlist, and get a Spotify playlist back. It's built with vanilla JavaScript, with Netlify serverless functions to handle OAuth 2.0 flows and proxy API requests around CORS restrictions. It integrates two third-party APIs with entirely different authentication schemes and maps song data between them.

**[View Live Site](https://ugtospotify.netlify.app/)**, or **[View on GitHub](https://github.com/voltage-egatlov/UGtoSpotify)**
