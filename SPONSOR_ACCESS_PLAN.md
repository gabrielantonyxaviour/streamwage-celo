# Sponsor Access Plan

Generated: 2026-06-22T22:07:30+07:00

## Official Surfaces

| Surface                             | Purpose                                             | Access path                                                   | Status                                       |
| ----------------------------------- | --------------------------------------------------- | ------------------------------------------------------------- | -------------------------------------------- |
| Celo docs: Build with AI            | Agentic app expectations, ERC-8004/x402 positioning | `https://docs.celo.org/build-on-celo/build-with-ai/overview`  | researched                                   |
| Celo docs: token contracts          | Celo Sepolia Mento stablecoin address               | `https://docs.celo.org/tooling/contracts/token-contracts`     | researched                                   |
| Celo Sepolia RPC                    | Contract deployment and smoke reads                 | `https://forno.celo-sepolia.celo-testnet.org`                 | planned                                      |
| Celo Sepolia Blockscout             | Explorer and contract verification proof            | `https://celo-sepolia.blockscout.com`                         | planned                                      |
| Celo Sepolia faucet                 | Native test CELO                                    | `https://faucet.celo.org/celo-sepolia` or Google Cloud faucet | not attempted                                |
| MiniPay                             | Worker claim UX and in-app browser detection        | injected provider `window.ethereum.isMiniPay`                 | implemented locally, real MiniPay not proven |
| Self Protocol                       | Employee identity gate before stream creation       | Self SDK/offchain callback to owner attestation path          | planned/partial                              |
| Karma Gap / Celo submission surface | Project registration/submission                     | to verify with Gabriel profile browser session                | not attempted                                |
| GitHub                              | Public repository                                   | Gabriel profile or verified `gh` owner                        | not attempted                                |

## Real State Transition To Prove

The demo must prove this sequence:

1. Employer wallet funds `StreamWageVault` with Celo Sepolia Mento Dollar (`USDm`) after ERC-20 approval.
2. Employer records a worker as Self-verified or clearly labels an owner-set verification attestation as the current proof substitute.
3. Employer creates a wage stream with a per-second stablecoin rate.
4. Time passes and `pending(streamId)` increases.
5. Worker wallet calls `withdrawAccrued(streamId)` and receives the accrued stablecoin.
6. Explorer links or command output prove the contract address, funding, stream creation, and withdrawal.

## Stablecoin Truth

The product story is cUSD payroll. Current Celo Sepolia docs list Mento Dollar `USDm` at `0xEF4d55D6dE8e8d73232827Cd1e9b2F2dBb45bC80`, not the mainnet cUSD token. This build must label Celo Sepolia proof as Mento USDm unless a mainnet cUSD proof is produced.

## Self-Service Attempts Required Before Asking Gabriel

- Check whether a deployer private key is available through the local vault helper without printing it.
- Check Celo Sepolia RPC reachability.
- If deployment key or faucet balance is missing, try documented faucet/dashboard flows with the Gabriel browser profile.
- If GitHub repo must be created in Gabriel's account, verify the active account first; use browser automation if profile ownership matters.

## Current Blockers

- Required council path `/Users/gabrielantonyxaviour/Documents/hackathons/celo-proof-of-ship/council/LATEST` is missing. Archived Celo council artifacts were used as context and this is recorded in the truth files.
- No deploy transaction, verified contract link, MiniPay real-device proof, Self callback proof, repo URL, or submission portal draft exists yet in this execution workspace.
