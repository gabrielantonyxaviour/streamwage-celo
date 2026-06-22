# Quality Gate

Hackathon: celo-proof-of-ship
Idea: streamwage
Updated: 2026-06-22T22:42:08+07:00

Final status: prototype

| Gate                                      | Evidence                                                                                                    | Status      |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------------- | ----------- |
| Unit/type/build checks                    | `npm run test` passed; `npm run build` passed                                                               | passed      |
| Integration/API/RPC/contract smoke checks | `npm run test:contracts` passed; `npm run rpc:check` passed against Celo Sepolia chain ID `11142220`        | passed      |
| Browser proof for primary flow            | `npm run test:e2e` passed with Playwright                                                                   | passed      |
| Local visual QA at 375 / 768 / 1440       | `outputs/visual-375.png`, `outputs/visual-768.png`, `outputs/visual-1440.png`; horizontal overflow check ok | passed      |
| Formal /polish                            | `playwright-cli-sessions browser start` failed because SSH to `m2worker` timed out                          | blocked     |
| Security/audit/dependency check           | `npm audit --audit-level=moderate --omit=dev` fails on `uuid` and `ws` advisories via wallet dependencies   | blocked     |
| Repo pushed                               | GitHub auth verified as `gabrielantonyxaviour`; repo push pending                                           | in-progress |
| Public/local demo URL                     | local dev proof at `http://127.0.0.1:5181/`; no public deploy                                               | partial     |
| Submission portal prep                    | Talent campaign and Karma guide opened with agent-browser; Talent showed logged-out state                   | partial     |
| Hidden mock/fake claim audit              | `TRUTH_AUDIT.md` labels owner-set Self attestation and no-deploy/no-mainnet gaps                            | passed      |
| Required council files                    | exact `celo-proof-of-ship/council/LATEST` path missing; archived fallback located and read                  | blocked     |

Allowed final statuses: submit-ready, demo-ready, blocked, prototype.
