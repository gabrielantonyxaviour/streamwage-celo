# API / Backend Plan

Generated: 2026-06-22T22:07:30+07:00

## Stack

- Frontend: Vite + React + TypeScript.
- Wallet layer: wagmi + viem + RainbowKit, with MiniPay injected-provider detection.
- Contract layer: Foundry Solidity project for `StreamWageVault`.
- Hosting target: Cloudflare Pages, matching Gabriel's Cloudflare-first default for hackathon builds.
- Backend service: no offchain backend required for the minimum demo. Self verification is modeled as an owner-set onchain attestation until a callback service is wired.

## Contract Data Model

`StreamWageVault` stores:

- `cUSD`/stablecoin token address.
- `payrollLiquidity`.
- `nextStreamId`.
- `isVerifiedWorker[address]`.
- `streams[streamId]` with worker, rate per second, accrued amount, last updated timestamp, paused flag, and existence flag.

## Contract API

| Function                                               | Actor          | Purpose                                                |
| ------------------------------------------------------ | -------------- | ------------------------------------------------------ |
| `fundPayroll(uint256 amount)`                          | employer owner | Pull approved stablecoin into payroll vault.           |
| `setWorkerVerification(address worker, bool verified)` | employer owner | Record Self verification result or demo attestation.   |
| `createStream(address worker, uint256 ratePerSecond)`  | employer owner | Start a wage stream for a verified worker.             |
| `pauseStream(uint256 streamId)`                        | employer owner | Pause accrual after accruing up to current block time. |
| `resumeStream(uint256 streamId)`                       | employer owner | Resume accrual from current block time.                |
| `withdrawAccrued(uint256 streamId)`                    | worker         | Claim accrued stablecoin.                              |
| `pending(uint256 streamId)`                            | anyone         | Read currently claimable amount.                       |

## Secrets / Environment

| Name                                 | Purpose                           | Storage policy                                                |
| ------------------------------------ | --------------------------------- | ------------------------------------------------------------- |
| `CELO_DEPLOYER_PRIVATE_KEY`          | Contract deployer wallet          | Read from local vault or shell env only; never write to repo. |
| `CELOSCAN_API_KEY` or Blockscout key | Contract verification if required | Local env only.                                               |
| `VITE_STREAMWAGE_VAULT_ADDRESS`      | Frontend contract target          | Public frontend env after deploy.                             |
| `VITE_SELF_VERIFIED_ADDRESS`         | Demo worker wallet default        | Public demo config only; no private key.                      |

## Real Integration Proof Path

1. `npm run test:contracts`
2. `npm run rpc:check`
3. Deploy to Celo Sepolia with Foundry and save the contract address.
4. Verify the contract on Celo Sepolia Blockscout.
5. Fund with official Celo Sepolia Mento USDm if the deployer has balance/allowance; otherwise deploy and label `MockCUSD` separately.
6. Run browser proof for employer funding/verification/stream creation and worker claim.

## Fallback Policy

- If no deployer key or faucet funds are available, keep the app local and mark all onchain flows as not proven.
- If Celo Sepolia USDm cannot be acquired, use `MockCUSD` only when the UI, README, truth audit, and builder report label it as demo token data.
- If Self Protocol callback cannot be completed, the current owner-set attestation is labeled as a Self-gate substitute rather than a completed Self verification.
