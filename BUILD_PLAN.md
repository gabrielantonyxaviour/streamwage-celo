# Build Plan

Generated: 2026-06-22T22:07:30+07:00

## Goal

Execute `streamwage`: a Celo payroll streaming app where an employer funds a stablecoin payroll vault, starts verified worker streams, and workers claim accrued pay from a MiniPay-friendly mobile view.

## Stack

- Vite + React + TypeScript.
- Foundry + Solidity + OpenZeppelin.
- wagmi + viem + RainbowKit.
- Framer Motion + lucide-react.
- Cloudflare Pages target for deployment.

## App Scope

- Employer console: wallet state, stablecoin approval/funding, worker verification attestation, stream creation.
- Worker claim: stream ID, claimable amount read, claim button.
- Contract: payroll vault with stablecoin funding, verified-worker gate, per-second accrual, pause/resume, worker withdrawal.
- Docs: README, demo script, submission packet, truth files.

## Demo Path

1. Open the landing/product cockpit.
2. Connect wallet on Celo Sepolia.
3. Show stablecoin/vault proof strip.
4. Employer funds the vault.
5. Employer records worker verification.
6. Employer creates a stream.
7. Worker sees pending accrual increase and claims.

## Plugin / Backend / API Choices

- No MeDo app generation is required for this codebase. The existing build is a Vite/Foundry app.
- No offchain API is required for the minimum demo.
- Self Protocol remains a planned integration path unless real callback proof is completed.
- Celo Sepolia official token proof uses Mento USDm per current Celo docs.

## Timeboxed Milestones

| Milestone                  | Target       | Done when                                                                       |
| -------------------------- | ------------ | ------------------------------------------------------------------------------- |
| Planning and truth files   | immediate    | All required files exist with honest statuses.                                  |
| Code import/hardening      | next         | App code lives in this execution workspace and stablecoin labels are corrected. |
| Automated checks           | next         | Contract tests, unit tests, build, and RPC check are run and recorded.          |
| Browser/local visual proof | next         | Local app screenshot QA at 375/768/1440 is recorded.                            |
| Repo/submission prep       | after checks | Repo/portal status is verified or blocker recorded.                             |
| Final report               | final        | `outputs/builder-report.md` summarizes evidence and next actions.               |

## Known Gaps

- Required current council path is missing; archived Celo council packet was used as context.
- No live deployment or verified contract address is proven yet.
- No real MiniPay in-app browser proof is proven yet.
- No real Self Protocol callback proof is proven yet.
