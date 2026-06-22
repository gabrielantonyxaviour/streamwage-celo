# Truth Audit

Hackathon: celo-proof-of-ship
Idea: streamwage
Updated: 2026-06-22T22:42:08+07:00

| Claim                                         | Reality: real / fixture / mock / blocked / not attempted / removed | Evidence                                                                                     | User-facing label needed? | Action                                                            |
| --------------------------------------------- | ------------------------------------------------------------------ | -------------------------------------------------------------------------------------------- | ------------------------- | ----------------------------------------------------------------- |
| Product is working                            | prototype                                                          | `npm run build`, `npm run test`, `npm run test:contracts`, `npm run test:e2e` passed locally | yes                       | Keep README/report status as prototype until deploy/onchain proof |
| Payroll vault contract exists                 | real local code                                                    | `contracts/StreamWageVault.sol`; Foundry tests pass                                          | no                        | Deploy to Celo before claiming live                               |
| Celo Sepolia proof uses cUSD                  | removed/incorrect if stated literally                              | Celo docs list Sepolia Mento Dollar as USDm; app now labels token as USDm                    | yes                       | Do not claim mainnet cUSD proof                                   |
| MiniPay claim works                           | partial                                                            | `useMiniPay` hook, responsive worker claim panel, 375 px screenshot and e2e proof            | yes                       | Produce real MiniPay wallet proof before submission               |
| Self Protocol verification is integrated      | fixture/partial                                                    | Contract has owner-set worker verification; no Self callback proof                           | yes                       | Label as owner-set attestation substitute                         |
| Contract is deployed and verified             | not attempted                                                      | no deployed StreamWageVault address, no Blockscout link                                      | yes                       | Deploy after funded deployer key/wallet is confirmed              |
| Public repo exists                            | real                                                               | `https://github.com/gabrielantonyxaviour/streamwage-celo`; GitHub API reports `PUBLIC`       | no                        | Use repo URL in submission packet                                 |
| Submission portal prepared                    | partial                                                            | Talent campaign and Karma guide opened; Talent showed logged-out state                       | yes                       | Login/access, add project, stop before final attestation          |
| Latest council packet read from required path | blocked                                                            | exact `/celo-proof-of-ship/council/LATEST` missing; archived Celo council fallback was read  | yes                       | Report blocker and do not treat fallback as current proof         |
| Dependency security is clean                  | blocked                                                            | `npm audit --audit-level=moderate --omit=dev` fails on wallet dependency advisories          | yes                       | Upgrade/replace wallet stack or wait for upstream patched release |

Rules:

- Do not claim live, onchain, deployed, submitted, verified, paid, sent, minted, uploaded, or connected without evidence.
- Fixtures are allowed only when visible in UI, README, demo script, and QUALITY_GATE.md.
