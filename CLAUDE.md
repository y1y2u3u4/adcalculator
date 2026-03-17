# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

AdCalc.tools — a free online marketing calculator suite (CPM, ROAS, break-even ROAS) with 2026 platform benchmarks. Built with Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS 4.

## Commands

```bash
npm run dev      # Dev server on localhost:3000
npm run build    # Production build (also validates TypeScript)
npm start        # Start production server
```

No test framework or linter is currently configured.

## Architecture

**App Router pages** (`src/app/`) are server components that import client-side calculator widgets. Each calculator page (e.g. `cpm-calculator/page.tsx`) includes its own SEO metadata, JSON-LD schema, formula explanations, and FAQs.

**Calculator components** (`src/components/`) use `"use client"` with `useState` + `useMemo` for reactive calculations. All math runs client-side — no API routes.

**Business logic** (`src/lib/calculations.ts`) contains pure functions (`calculateCPM`, `calculateROAS`, `calculateBreakevenROAS`) plus rating/formatting utilities. `benchmarks.ts` holds platform-specific data (Google, Meta, TikTok, LinkedIn, etc.).

**Styling** uses Tailwind v4 with custom CSS variables defined in `globals.css` (`--color-primary`, `--color-card`, etc.) and custom classes (`.calc-input`, `.result-card`, `.badge-good/average/poor`).

## Key Conventions

- Path alias: `@/*` maps to `src/*`
- All page content is in English
- Each calculator page embeds FAQPage + WebApplication JSON-LD for SEO
- Infinite/edge-case values are handled in calculation functions (division by zero returns Infinity, displayed as "∞")
