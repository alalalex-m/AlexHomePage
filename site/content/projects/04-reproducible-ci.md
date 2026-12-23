+++
title = "Reproducible CI Pipeline"
summary = "One workflow runs Zola's strict build check, Python asset generation, Rust formatting/clippy/tests, WASM worker build, and Cloudflare Pages + Worker deployment with environment separation."
weight = 4

[extra]
dates = "2026"
gradient = "#16a34a,#14532d"
emoji = "img/brand/emoji_brick.png"
emoji_width = 100
github = "https://github.com/alalalex-m/AlexHomePage"
+++

Failures stop before deploy; preview deployments run on pull requests and production deploys only from `main`.
