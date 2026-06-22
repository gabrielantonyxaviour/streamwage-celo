# TEST_ME — StreamWage

## What Works Locally

StreamWage is a Celo payroll-streaming prototype. Employers fund a stablecoin vault, attest a worker as verified, create a stream, and workers claim accrued stablecoin from a MiniPay-friendly view.

Current proof level:

- Local contract tests pass.
- Frontend build passes.
- Celo Sepolia RPC check passes.
- Browser readiness tests pass.
- Local visual QA screenshots exist.
- No Celo mainnet deployment is claimed.
- No real MiniPay in-app browser proof is claimed.
- No real Self Protocol callback proof is claimed.

## Local Test Commands

```bash
npm install
npm run test
npm run test:contracts
npm run rpc:check
npm run build
npm run test:e2e
```

## Local Browser Test

```bash
npm run dev -- --port 5181
```

Open `http://127.0.0.1:5181/`.

Expected:

- The page says `Celo Sepolia proof`.
- The stablecoin label is `USDm`.
- The page says the Self gate is owner-set attestation until callback proof exists.
- Employer and worker controls render.
- Buttons remain disabled until a wallet is connected, on Celo Sepolia, and `VITE_STREAMWAGE_VAULT_ADDRESS` is configured.

## Sepolia Deploy Path

Set:

```bash
export CELO_DEPLOYER_PRIVATE_KEY=...
export STABLECOIN_ADDRESS=0xEF4d55D6dE8e8d73232827Cd1e9b2F2dBb45bC80
```

Then deploy with Foundry and set:

```bash
VITE_STREAMWAGE_VAULT_ADDRESS=0x...
VITE_SELF_VERIFIED_ADDRESS=0x...
```

## Mainnet / Proof of Ship Path

The Celo Proof of Ship guide requires mainnet contract addresses in Karma. To become submit-ready:

- Deploy on Celo mainnet.
- Add the public GitHub repo.
- Add contract addresses, payout address, and Divvi profile ID in Karma.
- Attach final screenshots, video, and deck.
