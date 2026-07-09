import "dotenv/config";

export interface BundlerConfig {
  rpcUrl: string;
  wsUrl: string;
  fundPrivateKey: string;
  tokenName: string;
  tokenSymbol: string;
  tokenImage: string;
  tokenDescription: string;
  mintSuffix: string;
  devBuySol: number;
  sniperWallets: number;
  sniperBuyMin: number;
  sniperBuyMax: number;
  jitoTipSol: number;
  autoPumpSwap: boolean;
  licenseKey: string;
}

function req(name: string): string {
  const v = process.env[name];
  if (!v) throw new Error(`Missing required env: ${name} (copy .env.copy → .env and fill it in)`);
  return v;
}

export function loadConfig(): BundlerConfig {
  // Pump.fun bundles cap at 8 sniper wallets — anything higher won't fit one atomic Jito bundle.
  const snipers = Math.min(8, Math.max(0, Number(process.env.SNIPER_WALLETS ?? 8)));
  return {
    rpcUrl: req("RPC_URL"),
    wsUrl: process.env.WS_URL ?? "",
    fundPrivateKey: req("FUND_PRIVATE_KEY"),
    tokenName: process.env.TOKEN_NAME ?? "Demo Token",
    tokenSymbol: process.env.TOKEN_SYMBOL ?? "DEMO",
    tokenImage: process.env.TOKEN_IMAGE ?? "",
    tokenDescription: process.env.TOKEN_DESCRIPTION ?? "",
    mintSuffix: process.env.MINT_SUFFIX ?? "pump",
    devBuySol: Number(process.env.DEV_BUY_SOL ?? 1.5),
    sniperWallets: snipers,
    sniperBuyMin: Number(process.env.SNIPER_BUY_MIN ?? 0.25),
    sniperBuyMax: Number(process.env.SNIPER_BUY_MAX ?? 0.9),
    jitoTipSol: Number(process.env.JITO_TIP_SOL ?? 0.001),
    autoPumpSwap: (process.env.AUTO_PUMPSWAP ?? "true") === "true",
    licenseKey: process.env.LICENSE_KEY ?? "",
  };
}
