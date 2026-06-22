# Feature Matrix

Hackathon: celo-proof-of-ship
Idea: streamwage
Updated: 2026-06-22T22:42:08+07:00

| Feature / claim                                      | Source evidence                                      | Implementation path                                     | Test / proof                                                   | Status      | Gap / blocker                                                               |
| ---------------------------------------------------- | ---------------------------------------------------- | ------------------------------------------------------- | -------------------------------------------------------------- | ----------- | --------------------------------------------------------------------------- |
| Payroll vault streams stablecoin wages by the second | StreamWage brief and existing sibling contract       | `contracts/StreamWageVault.sol`                         | `npm run test:contracts` passed                                | tested      | Not deployed to Celo; local Foundry proof only.                             |
| Employer funds payroll vault                         | StreamWage brief                                     | `fundPayroll`, frontend employer console                | `npm run test:contracts`, `npm run test:e2e` pass              | tested      | Real wallet funding tx not produced.                                        |
| Worker must be verified before stream creation       | StreamWage brief Self gate                           | `setWorkerVerification`, `createStream` guard           | Contract verified/unverified tests pass                        | tested      | Real Self callback not proven; owner-set attestation is labeled.            |
| Worker claims accrued pay                            | StreamWage brief MiniPay claim                       | `withdrawAccrued`, worker claim panel                   | Contract claim test and e2e panel proof pass                   | tested      | Real wallet claim tx not produced.                                          |
| MiniPay-friendly worker view                         | Celo MiniPay requirement                             | `src/hooks/useMiniPay.ts`, responsive claim panel       | 375 px screenshot and e2e proof pass                           | implemented | Real MiniPay in-app wallet/device proof blocked/not attempted.              |
| Celo Sepolia Mento stablecoin wiring                 | Celo docs token contracts                            | `src/lib/contracts.ts`, deploy script env               | `npm run rpc:check` passed; token link rendered                | implemented | Mainnet cUSD is not claimed; Sepolia token is labeled as USDm.              |
| High-end template-backed landing/product cockpit     | Template catalog and MotionSites RIVR/Prisma prompts | `src/App.tsx`, `src/components/ProofLedger.tsx`, styles | screenshots at 375/768/1440 and overflow check                 | tested      | Formal `/polish` blocked by M2 SSH timeout.                                 |
| Public repo and submission packet                    | Execution contract                                   | `README.md`, `EXECUTION_PACKET.md`, GitHub repo         | public repo verified at `gabrielantonyxaviour/streamwage-celo` | tested      | Submission portal final fields still pending.                               |
| Official submission portal preparation               | Talent/Karma official pages                          | `SUBMISSION_PORTAL_PLAN.md`, agent-browser sessions     | Talent and Karma opened/read-only inspected                    | partial     | Talent profile not logged in; final submission requires approval and proof. |

Statuses: planned, implemented, tested, partial, in-progress, blocked, removed.
