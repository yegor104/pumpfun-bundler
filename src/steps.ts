import { Connection, Keypair } from "@solana/web3.js";
import { BundlerConfig } from "./config";
import { sniperWallets, vanityMint } from "./wallets";

/**
 * Pump.fun launch bundler — the atomic one-shot sequence:
 *
 *   1. grind a vanity "…pump" mint
 *   2. create the token on the bonding curve  +  creator dev-buy  (createV2AndBuy)
 *   3. bundled sniper wave — up to 8 fresh wallets buy in the SAME block
 *   4. land it all as ONE atomic Jito bundle (all-or-nothing, MEV-safe)
 *   5. watch the curve → auto-migrate liquidity to PumpSwap at graduation
 *
 * NOTE: this public build ships the DEMO engine. The production path
 * (createV2AndBuy instruction building, Jito bundle assembly + tip routing,
 * the sniper-wave signer set and the PumpSwap auto-migration watcher) is part
 * of the licensed release. Full version: Telegram @crypto_coruption
 */

const rand = (min: number, max: number) => min + Math.random() * (max - min);
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const short = (kp: Keypair) => kp.publicKey.toBase58().slice(0, 4);

export async function runLaunch(_conn: Connection, cfg: BundlerConfig): Promise<void> {
  if (!cfg.licenseKey) {
    console.log("⚠  No LICENSE_KEY — running in DEMO mode (simulated launch, no on-chain ops).");
    console.log("   Unlock the full bundler → Telegram @crypto_coruption\n");
  }

  // 1 — vanity mint
  const mint = vanityMint(cfg.mintSuffix);
  console.log(`▸ mint     : ground vanity address …${cfg.mintSuffix}  (${short(mint)}…)  (simulated)`);
  await sleep(500);

  // 2 — create + atomic dev-buy in one tx (createV2AndBuy)
  console.log(`▸ create   : ${cfg.tokenName} ($${cfg.tokenSymbol}) on bonding curve  (simulated)`);
  console.log(`▸ dev-buy  : ${cfg.devBuySol.toFixed(2)} SOL  ·  same-tx createV2AndBuy  (simulated)`);
  await sleep(500);

  // 3 — bundled sniper wave (fresh wallets, same block)
  const snipers = sniperWallets(cfg.sniperWallets);
  console.log(`▸ snipers  : ${snipers.length} fresh wallets queued into the bundle`);
  for (let i = 0; i < snipers.length; i++) {
    const buy = rand(cfg.sniperBuyMin, cfg.sniperBuyMax);
    console.log(`   #${i + 1} wallet ${short(snipers[i])}…  BUY ${buy.toFixed(3)} SOL  (simulated)`);
    await sleep(120);
  }

  // 4 — land as one atomic Jito bundle
  console.log(`▸ bundle   : create + dev-buy + ${snipers.length} snipers → 1 atomic Jito bundle`);
  console.log(`             tip ${cfg.jitoTipSol.toFixed(4)} SOL  ·  all-or-nothing  (simulated)`);
  await sleep(600);
  console.log("             ✓ bundle landed in slot (simulated)\n");

  // 5 — auto-migration to PumpSwap at graduation
  if (cfg.autoPumpSwap) {
    console.log("▸ migrate  : watching curve → auto-add liquidity on PumpSwap at graduation (armed)");
  }

  console.log("\n✓ launch sequence complete (DEMO). Full engine → Telegram @crypto_coruption");
}
