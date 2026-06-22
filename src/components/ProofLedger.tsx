import { CircleDollarSign, Clock3, ShieldCheck } from "lucide-react";
import { STABLECOIN_DISPLAY_NAME, STABLECOIN_SYMBOL } from "../lib/contracts";

export function ProofLedger() {
  return (
    <section className="proof-ledger" aria-label="demo proof ledger">
      <div>
        <Clock3 size={18} />
        <span>Accrual changes every block-time second.</span>
      </div>
      <div>
        <ShieldCheck size={18} />
        <span>
          Self gate currently uses owner-set attestation until callback proof
          exists.
        </span>
      </div>
      <div>
        <CircleDollarSign size={18} />
        <span>
          Celo Sepolia token is official {STABLECOIN_DISPLAY_NAME}{" "}
          {STABLECOIN_SYMBOL}; mainnet cUSD proof is not claimed.
        </span>
      </div>
    </section>
  );
}
