# Execution Packet

Updated: 2026-06-22T22:42:08+07:00

## Project

StreamWage turns payroll into a Celo stablecoin stream. Employers fund one vault, attest workers as verified, and start per-second wage streams. Workers open the MiniPay-friendly claim view and pull earned pay as it accrues.

## Judging Criteria Mapping

| Criterion              | StreamWage evidence path                                                                                                   |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Real-world payments    | Payroll is a direct everyday stablecoin payment workflow.                                                                  |
| Celo-native value      | Celo Sepolia, Mento stablecoin, low-cost mobile-first MiniPay claim path.                                                  |
| Agent/automation value | Payroll accrual and worker claimability are enforced by contract; optional Self gate and auto-claim agent can be extended. |
| Technical depth        | Solidity vault, Foundry tests, wallet integration, stablecoin approval/funding/claim flow.                                 |
| Honest proof           | Truth files separate verified local tests from unproven deployment/MiniPay/Self claims.                                    |

## README Outline

1. What StreamWage is.
2. Demo status and truth labels.
3. Architecture diagram.
4. Contract API.
5. Celo Sepolia setup.
6. Frontend setup.
7. Test commands.
8. Deployment and verification instructions.
9. Known blockers.

## Demo Script

1. Show first-screen product cockpit and proof strip.
2. Connect wallet and confirm Celo Sepolia target.
3. Employer approves/funds stablecoin payroll.
4. Employer marks worker verified.
5. Employer creates stream at a cUSD/USDm hourly rate.
6. Worker claim panel reads accrued amount.
7. Worker claims and explorer/transaction proof is shown.
8. Close by stating which proofs are real and which are not yet completed.

## Video Script

"StreamWage is payroll for workers who need money as they earn it, not two weeks later. On Celo, an employer funds a stablecoin vault once. A verified worker gets a stream that accrues every second. The worker opens the MiniPay claim screen, sees the earned amount, and pulls it into their wallet. This proof build separates real Celo Sepolia contract checks from remaining deployment, MiniPay, and Self Protocol proof work."

## Final Checklist

- [x] App code in execution workspace.
- [x] Contract tests pass.
- [x] Frontend build passes.
- [x] RPC check passes or blocker recorded.
- [x] Browser proof captured.
- [x] Local visual QA captured at 375/768/1440.
- [ ] Repo status verified and pushed.
- [x] Submission portal status verified as read-only/logged-out.
- [x] `FEATURE_MATRIX.md`, `INTEGRATION_MATRIX.md`, `TRUTH_AUDIT.md`, and `QUALITY_GATE.md` updated.
- [ ] `outputs/builder-report.md` written.
