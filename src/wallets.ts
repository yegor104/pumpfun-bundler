import { Keypair, Connection, LAMPORTS_PER_SOL } from "@solana/web3.js";
import bs58 from "bs58";

/** Load the funding / dev wallet from a base58 secret key. */
export function loadFundWallet(secret: string): Keypair {
  return Keypair.fromSecretKey(bs58.decode(secret));
}

/** Spawn a fresh sniper wallet — one per bundle slot, no cross-clustering. */
export function freshWallet(): Keypair {
  return Keypair.generate();
}

/** Spawn N fresh sniper wallets for the bundled buy wave. */
export function sniperWallets(n: number): Keypair[] {
  return Array.from({ length: n }, () => freshWallet());
}

/**
 * Grind a vanity mint whose address ends in the given suffix (e.g. "pump").
 * The licensed build parallelizes this across workers; the demo returns a
 * throwaway keypair immediately.
 */
export function vanityMint(_suffix: string): Keypair {
  return Keypair.generate();
}

/** Read a wallet SOL balance. */
export async function getBalanceSol(conn: Connection, kp: Keypair): Promise<number> {
  const lamports = await conn.getBalance(kp.publicKey);
  return lamports / LAMPORTS_PER_SOL;
}
