# DEMO VIDEO SCRIPT — StreamWage Prototype

Use this script for the current prototype. Replace the "prototype" caveats only after mainnet, MiniPay, and Self proofs are real.

## 0:00-0:20 — Hook

On screen: StreamWage first screen.

Voiceover: "StreamWage turns payroll into a stablecoin stream. A worker does not wait for payday; earned pay accrues every second and can be claimed from a mobile wallet view."

## 0:20-0:55 — Employer Flow

On screen: Employer console.

Voiceover: "The employer funds one payroll vault, records a worker verification attestation, and creates a wage stream. In this prototype, the verification is an owner-set attestation. A production submission would wire the Self Protocol callback before claiming full identity proof."

## 0:55-1:25 — Worker Claim

On screen: Worker claim panel.

Voiceover: "The worker enters their stream ID and sees claimable stablecoin. Once a deployed vault address and wallet are configured, the claim button calls `withdrawAccrued` and transfers the earned amount."

## 1:25-1:55 — Celo Fit

On screen: Proof ledger and USDm token link.

Voiceover: "The Celo Sepolia proof target is Mento Dollar USDm. The product target is Celo stablecoin payroll with a MiniPay-first claim surface. This build avoids claiming mainnet cUSD or real MiniPay proof until those transactions are completed."

## 1:55-2:20 — Proof Status

On screen: README proof commands or terminal output.

Voiceover: "The current evidence is local: Foundry contract tests, Vitest, Vite build, RPC smoke check, Playwright readiness tests, and responsive screenshots. To submit for Proof of Ship, the remaining steps are mainnet deployment, public deployment, Karma project enrollment, and final assets."
