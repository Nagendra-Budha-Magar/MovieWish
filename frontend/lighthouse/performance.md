# Performance Report

## Before

| Metric | Value |
|---|---|
| Performance Score | 77 |
| FCP | 2.2s |
| LCP | 5.1s |
| TBT | 120ms |
| CLS | 0 |

## Changes

- Optimised hero image (WebP, srcSet, width/height, fetchPriority)
- Added image preload in index.html
- Verified route-based code splitting
- Added `Cache-Control: no-cache` to `vite preview` in vite.config.js

## After

| Metric | Value |
|---|---|
| Performance Score | 93 |
| FCP | 2.1s |
| LCP | 2.9s |
| TBT | 60ms |
| CLS | 0 |

## Caching Strategy

Locally, `vite preview` sends `Cache-Control: no-cache` for every file (set in vite.config.js). The table below is the strategy for a real deployment (Nginx / CDN).

| Resource | Cache Header |
|---|---|
| index.html | no-cache |
| hashed JS/CSS | public, max-age=31536000, immutable |
| images | max-age=86400 |
| API responses | no-store |
