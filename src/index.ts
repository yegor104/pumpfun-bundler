import { Connection } from "@solana/web3.js";
import { loadConfig } from "./config";
import { loadFundWallet, getBalanceSol } from "./wallets";
import { runLaunch } from "./steps";

async function main() {
  console.log("┌───────────────────────────────────────┐");
  console.log("│            Pump.fun Bundler             │");
  console.log("│  create · dev-buy · bundled snipe wave  │");
  console.log("└───────────────────────────────────────┘\n");

  const cfg = loadConfig();
  const conn = new Connection(cfg.rpcUrl, "confirmed");

  const fund = loadFundWallet(cfg.fundPrivateKey);
  const bal = await getBalanceSol(conn, fund);
  console.log(`Dev wallet : ${fund.publicKey.toBase58()}`);
  console.log(`Balance    : ${bal.toFixed(4)} SOL`);
  console.log(`Token      : ${cfg.tokenName} ($${cfg.tokenSymbol})`);
  console.log(`Dev-buy    : ${cfg.devBuySol.toFixed(2)} SOL (createV2AndBuy)`);
  console.log(`Snipers    : ${cfg.sniperWallets} wallets · ${cfg.sniperBuyMin}–${cfg.sniperBuyMax} SOL each`);
  console.log(`Jito tip   : ${cfg.jitoTipSol.toFixed(4)} SOL`);
  console.log(`PumpSwap   : ${cfg.autoPumpSwap ? "auto-migrate armed" : "off"}\n`);

  await runLaunch(conn, cfg);
}

main().catch((e) => {
  console.error("Fatal:", e.message);
  process.exit(1);
});
