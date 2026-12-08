# GameHub South Africa: Agent Workspace Guide

This directory contains repository-specific instructions for AI coding agents working on the GameHub South Africa marketing website preview.

## Files in `.agents/`

- [`project-rules.md`](./project-rules.md): Hard product truth, privacy/POPIA boundaries, compatibility accuracy, and simulation constraints.
- [`copy-and-brand.md`](./copy-and-brand.md): Visual tokens, South African parent tone, approved brand phrases, and anti-AI-slop rules.
- [`testing-and-verification.md`](./testing-and-verification.md): Required unit tests, type-check, build, and browser verification commands.

## Quick Commands

```bash
npx tsx --test src/utils/betaSimulation.test.ts src/utils/analytics.test.ts src/data/capabilities.test.ts
npm run lint
npm run build
```
