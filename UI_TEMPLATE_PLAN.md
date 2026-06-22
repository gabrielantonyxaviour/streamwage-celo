# UI Template Plan

Generated: 2026-06-22T22:07:30+07:00

## Catalog Sources Read

- `/Users/gabrielantonyxaviour/Documents/templates/INDEX.md`
- `/Users/gabrielantonyxaviour/Documents/templates/.motionsites-prompts/INDEX.json`
- MotionSites prompt: `rivr.md`
- MotionSites prompt: `prisma-creative-studio.md`
- MotionSites prompt: `codenest-coding-platform.md`

## Chosen Production Template Influence

- Primary catalog influence: `template-saas-marketing` / Linear-style product credibility for a focused SaaS/payment product.
- Secondary catalog influence: `template-larinova-landing` for GSAP/Lenis-quality motion expectations, but no heavy 3D dependency for this build.

## Chosen MotionSites Prompt Influence

- Primary prompt: `rivr-hero`. The "Fluid Asset Streams" concept maps directly to wage streams, glass panels, and payroll liquidity.
- Secondary prompt: `prisma-landing`. Use cinematic section rhythm, large typography, and bottom-aligned hero storytelling without copying the warm cream palette wholesale.
- Reference-only prompt: `codenest-hero`. Useful for strong dark hero overlays and purposeful grid lines.

## Visual System

- Palette: deep payroll black `#050706`, mint ledger `#76f2b3`, Celo gold `#f8cc45`, glass white `rgba(255,255,255,0.08)`, stablecoin blue `#8fd3ff`, ink `#eaf7ef`.
- Typography: system sans for body, high-contrast large display treatment for `StreamWage`, compact utility labels for wallet and proof metadata.
- Layout: first viewport is a product cockpit, not a marketing-only hero. Left side explains the wage stream; right side shows wallet/vault proof and current deployment state. The next band exposes employer and worker controls immediately.
- Signature element: a live "wage river" strip showing seconds-to-stablecoin accrual, visually borrowed from RIVR's fluid stream language.

## First-Screen Judge Moment

Within the first viewport, judges should understand: "An employer funds one Celo stablecoin vault; verified workers claim salary from MiniPay as it accrues." The judge should also see whether the current build is deployed or local-only without reading the README.

## Motion Language

- Use Framer Motion for entrance timing and subtle control state changes.
- Avoid generic feature-card grids. Feature proof should appear as a step ledger and live controls.
- Respect reduced motion.

## Interaction Details

- Employer panel: fund payroll, record verification, create stream.
- Worker panel: enter stream ID, see claimable amount, claim accrued pay.
- Proof strip: network, vault address, stablecoin address, MiniPay detection, and latest action.
- UI must label Celo Sepolia USDm and any mock/demo token clearly.

## Files / Patterns To Reuse Or Adapt

- Adapt sibling app components from `/Users/gabrielantonyxaviour/Documents/hackathons/celo-proof-of-ship/streamwage/src`.
- Replace any plain CRUD styling with RIVR-inspired fluid/glass first-screen and Prisma-like cinematic proof sections.
- Keep lucide icons and Framer Motion already present in dependencies.

## Visual QA Acceptance

- 375, 768, and 1440 px screenshots show no horizontal overflow or overlapping hero/control text.
- Primary employer and worker actions remain visible and usable on mobile.
- Wallet/proof labels do not claim real deploy or live MiniPay proof unless evidence exists.
- Formal `/polish` status must be recorded separately from local visual QA.
