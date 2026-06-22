# StreamWage

MiniPay-friendly payroll streams on Celo.

StreamWage lets an employer fund a stablecoin payroll vault, mark a worker as verified, create a per-second wage stream, and let the worker claim accrued pay from a mobile-first wallet view.

## Current Status

This repository is a working local prototype with passing contract, unit, build, RPC, and Playwright readiness checks.

Public repo: https://github.com/gabrielantonyxaviour/streamwage-celo

Truth labels:

- Contract tests are real and pass locally.
- Celo Sepolia RPC check is real and passes.
- Frontend build is real and passes.
- Celo Sepolia stablecoin target is official Mento Dollar `USDm`.
- Mainnet cUSD deployment is not claimed.
- Celo mainnet contract deployment is not completed.
- MiniPay real in-app browser proof is not completed.
- Self Protocol callback proof is not completed; the prototype uses an owner-set worker verification attestation.

## Why Celo

Payroll is a real-world stablecoin use case. Celo adds low-cost mobile payment rails, MiniPay distribution, and Mento stablecoin infrastructure. For the Proof of Ship program, the remaining production step is to deploy the contract to Celo mainnet and submit the mainnet contract address through Karma/Talent.

## Architecture

```text
Employer wallet
  -> approves USDm/cUSD
  -> fundPayroll(amount)
  -> setWorkerVerification(worker, true)
  -> createStream(worker, ratePerSecond)

Worker wallet / MiniPay view
  -> reads pending(streamId)
  -> withdrawAccrued(streamId)
  -> receives accrued stablecoin
```

## Contract

`contracts/StreamWageVault.sol`:

- `fundPayroll(uint256 amount)`
- `setWorkerVerification(address worker, bool verified)`
- `createStream(address worker, uint256 ratePerSecond)`
- `pauseStream(uint256 streamId)`
- `resumeStream(uint256 streamId)`
- `withdrawAccrued(uint256 streamId)`
- `pending(uint256 streamId)`

Security posture:

- OpenZeppelin `Ownable`
- `ReentrancyGuard`
- `SafeERC20`
- Pull-based worker claims
- Verified-worker gate before stream creation

## Frontend

Vite + React + TypeScript + wagmi + viem + RainbowKit.

The first screen includes:

- Celo Sepolia proof labels
- USDm stablecoin target
- MiniPay detection/fallback label
- Employer console
- Worker claim panel
- Proof ledger that avoids unproven mainnet/Self claims

## Setup

```bash
npm install
npm run test
npm run test:contracts
npm run rpc:check
npm run build
npm run test:e2e
```

## Environment

```bash
VITE_STREAMWAGE_VAULT_ADDRESS=0x...
VITE_SELF_VERIFIED_ADDRESS=0x...
VITE_WALLETCONNECT_PROJECT_ID=...
```

Deployment private keys must stay in local shell/vault only.

## Proof Commands Run

- `npm run test`: 2 Vitest tests passed.
- `npm run test:contracts`: 5 Foundry tests passed.
- `npm run rpc:check`: Celo Sepolia chain ID `11142220` returned successfully.
- `npm run build`: Vite production build passed, with wallet bundle-size warnings.
- `npm run test:e2e`: 2 Playwright readiness tests passed.

## Visual Evidence

Local visual QA screenshots:

- `outputs/visual-375.png`
- `outputs/visual-768.png`
- `outputs/visual-1440.png`

Horizontal overflow check passed at 375, 768, and 1440 px.

## Proof of Ship Submission Notes

Official surfaces checked:

- Talent campaign: `https://talent.app/~/earn/celo-proof-of-ship`
- Karma guide: `https://docs.gap.karmahq.xyz/how-to-guides/partners/celo-proof-of-ship`

The Karma guide requires a project profile, funding program enrollment, GitHub repo, contract addresses, payout address, Divvi profile ID, milestone updates, and final assets/video/presentation. This prototype is not submit-ready until a Celo mainnet contract and public deployment exist.
