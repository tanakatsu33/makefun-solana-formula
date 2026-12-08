import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Preserve the supplied contest text verbatim, including punctuation and spacing.
const entry = "06:00 UTC daily. INGEST: Helius webhooks stream swaps from 400 smart wallets; Birdeye API pulls OHLCV for top 200 Solana tokens; Pyth prices SOL; all into Postgres. SCORE: flag tokens with 24h volume >3x their 7-day median, net smart-wallet inflow >$50k, holder growth >5%; GPT-5-mini labels each flag narrative, rumor or farm-bait from X chatter - only narrative survives. ALERT: Telegram for traders, email digest for research; one alert per token per 24h, re-alert only on a 20% score rise. FAIL LOUD: backoff retries, then a DATA GAP alert replaces the digest; API spend capped at $3/day.";

if (entry.length === 0 || /[\r\n]/.test(entry)) {
  throw new Error("Entry must be a nonempty single paragraph.");
}

if (Buffer.byteLength(entry, "utf8") !== 592) {
  throw new Error("Entry must be exactly 592 UTF-8 bytes.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
