import { useMemo, useState } from "react";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { motion } from "framer-motion";
import {
  ArrowDownToLine,
  BadgeCheck,
  CircleDollarSign,
  Smartphone,
  UserRoundCheck,
} from "lucide-react";
import { formatUnits, parseUnits } from "viem";
import { useAccount, useReadContract, useWriteContract } from "wagmi";
import { ProofLedger } from "./components/ProofLedger";
import { useMiniPay } from "./hooks/useMiniPay";
import {
  CELO_SEPOLIA_CHAIN_ID,
  CELO_SEPOLIA_EXPLORER,
  SELF_VERIFIED_ADDRESS,
  STABLECOIN_ADDRESS,
  STABLECOIN_DISPLAY_NAME,
  STABLECOIN_SYMBOL,
  STREAMWAGE_VAULT_ADDRESS,
  erc20Abi,
  streamWageAbi,
} from "./lib/contracts";
import {
  formatShortAddress,
  hourlyStablecoinToRatePerSecond,
} from "./lib/money";

const configuredVault = !STREAMWAGE_VAULT_ADDRESS.endsWith(
  "0000000000000000000000000000000000000000",
);

function App() {
  const { address, isConnected, chainId } = useAccount();
  const { isMiniPay } = useMiniPay();
  const { writeContractAsync, isPending } = useWriteContract();

  const [worker, setWorker] = useState(SELF_VERIFIED_ADDRESS);
  const [fundAmount, setFundAmount] = useState("100");
  const [hourlyRate, setHourlyRate] = useState("2.50");
  const [streamId, setStreamId] = useState("0");
  const [lastAction, setLastAction] = useState(
    "Local cockpit ready. Contract deployment proof is still pending.",
  );

  const parsedStreamId =
    streamId.trim() === ""
      ? 0n
      : BigInt(streamId.replace(/[^0-9]/g, "") || "0");

  const pendingQuery = useReadContract({
    address: STREAMWAGE_VAULT_ADDRESS,
    abi: streamWageAbi,
    functionName: "pending",
    args: [parsedStreamId],
    chainId: CELO_SEPOLIA_CHAIN_ID,
    query: { enabled: configuredVault && isConnected },
  });

  const pendingCusd = useMemo(() => {
    const value = pendingQuery.data ?? 0n;
    return Number(formatUnits(value, 18)).toLocaleString(undefined, {
      maximumFractionDigits: 4,
    });
  }, [pendingQuery.data]);

  const connectedToCelo = chainId === CELO_SEPOLIA_CHAIN_ID;

  async function approveAndFund() {
    const amount = parseUnits(fundAmount || "0", 18);
    await writeContractAsync({
      address: STABLECOIN_ADDRESS,
      abi: erc20Abi,
      functionName: "approve",
      args: [STREAMWAGE_VAULT_ADDRESS, amount],
    });
    await writeContractAsync({
      address: STREAMWAGE_VAULT_ADDRESS,
      abi: streamWageAbi,
      functionName: "fundPayroll",
      args: [amount],
    });
    setLastAction(`Funding submitted for ${fundAmount} ${STABLECOIN_SYMBOL}.`);
  }

  async function verifyWorker() {
    await writeContractAsync({
      address: STREAMWAGE_VAULT_ADDRESS,
      abi: streamWageAbi,
      functionName: "setWorkerVerification",
      args: [worker as `0x${string}`, true],
    });
    setLastAction(`Marked ${formatShortAddress(worker)} as Self verified.`);
  }

  async function createStream() {
    const ratePerSecond = hourlyStablecoinToRatePerSecond(hourlyRate);
    await writeContractAsync({
      address: STREAMWAGE_VAULT_ADDRESS,
      abi: streamWageAbi,
      functionName: "createStream",
      args: [worker as `0x${string}`, ratePerSecond],
    });
    setLastAction(
      `Created stream for ${formatShortAddress(worker)} at ${hourlyRate} ${STABLECOIN_SYMBOL}/hour.`,
    );
  }

  async function claim() {
    await writeContractAsync({
      address: STREAMWAGE_VAULT_ADDRESS,
      abi: streamWageAbi,
      functionName: "withdrawAccrued",
      args: [parsedStreamId],
    });
    setLastAction(`Claim submitted for stream #${parsedStreamId.toString()}.`);
  }

  const actionDisabled =
    !configuredVault || !isConnected || !connectedToCelo || isPending;

  return (
    <main className="app-shell">
      <section className="hero">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <p className="eyebrow">
            Celo Sepolia proof · {STABLECOIN_DISPLAY_NAME} {STABLECOIN_SYMBOL} ·
            MiniPay-ready
          </p>
          <h1>StreamWage</h1>
          <p className="lede">
            Real-time payroll streams for verified workers. Employers fund one
            stablecoin vault; workers claim earned pay from MiniPay the moment
            it accrues.
          </p>
          <div className="proof-row" aria-label="integration status">
            <span>
              <CircleDollarSign size={16} /> {STABLECOIN_SYMBOL} test token
            </span>
            <span>
              <Smartphone size={16} />{" "}
              {isMiniPay ? "MiniPay detected" : "MiniPay responsive fallback"}
            </span>
            <span>
              <BadgeCheck size={16} /> Owner-set Self attestation
            </span>
          </div>
          <div className="stream-river" aria-label="wage stream visualization">
            <span />
            <span />
            <span />
          </div>
        </motion.div>
        <motion.div
          className="wallet-panel"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.12 }}
        >
          {isMiniPay ? (
            <p className="minipay-pill">MiniPay auto-connect active</p>
          ) : (
            <ConnectButton />
          )}
          <dl>
            <div>
              <dt>Wallet</dt>
              <dd>{formatShortAddress(address)}</dd>
            </div>
            <div>
              <dt>Network</dt>
              <dd>
                {connectedToCelo ? "Celo Sepolia" : "Switch to Celo Sepolia"}
              </dd>
            </div>
            <div>
              <dt>Vault</dt>
              <dd>
                {configuredVault
                  ? formatShortAddress(STREAMWAGE_VAULT_ADDRESS)
                  : "Deploy pending"}
              </dd>
            </div>
            <div>
              <dt>Stablecoin</dt>
              <dd>{STABLECOIN_SYMBOL}</dd>
            </div>
          </dl>
        </motion.div>
      </section>

      <ProofLedger />

      <section className="workspace">
        <div className="operator-panel">
          <div className="panel-heading">
            <UserRoundCheck size={20} />
            <div>
              <h2>Employer console</h2>
              <p>
                Fund the vault, attest a Self-verified worker, then start their
                stream.
              </p>
            </div>
          </div>
          <label>
            Worker address
            <input
              value={worker}
              onChange={(event) => setWorker(event.target.value)}
              placeholder="0x worker wallet"
            />
          </label>
          <label>
            Fund amount, {STABLECOIN_SYMBOL}
            <input
              inputMode="decimal"
              value={fundAmount}
              onChange={(event) => setFundAmount(event.target.value)}
            />
          </label>
          <button disabled={actionDisabled} onClick={approveAndFund}>
            Approve and fund payroll
          </button>
          <button disabled={actionDisabled || !worker} onClick={verifyWorker}>
            Record Self verification
          </button>
          <label>
            Wage rate, {STABLECOIN_SYMBOL} per hour
            <input
              inputMode="decimal"
              value={hourlyRate}
              onChange={(event) => setHourlyRate(event.target.value)}
            />
          </label>
          <button disabled={actionDisabled || !worker} onClick={createStream}>
            Create wage stream
          </button>
        </div>

        <div className="claim-panel">
          <div className="panel-heading">
            <ArrowDownToLine size={20} />
            <div>
              <h2>Worker claim</h2>
              <p>MiniPay-first claim flow for the worker wallet.</p>
            </div>
          </div>
          <label>
            Stream ID
            <input
              inputMode="numeric"
              value={streamId}
              onChange={(event) =>
                setStreamId(event.target.value.replace(/[^0-9]/g, ""))
              }
            />
          </label>
          <div className="accrual-meter">
            <span>Claimable now</span>
            <strong>
              {pendingCusd} {STABLECOIN_SYMBOL}
            </strong>
          </div>
          <button
            className="claim-button"
            disabled={actionDisabled}
            onClick={claim}
          >
            Claim accrued {STABLECOIN_SYMBOL}
          </button>
          <p className="hint">
            Contract calls require a deployed vault address in
            `VITE_STREAMWAGE_VAULT_ADDRESS`.
          </p>
        </div>
      </section>

      <section className="status-strip">
        <p>{lastAction}</p>
        <a
          href={`${CELO_SEPOLIA_EXPLORER}/address/${STABLECOIN_ADDRESS}`}
          target="_blank"
          rel="noreferrer"
        >
          {STABLECOIN_SYMBOL} token
        </a>
      </section>
    </main>
  );
}

export default App;
