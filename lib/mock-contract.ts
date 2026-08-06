/**
 * Contract layer — routes to real Solana contract or mock based on environment.
 * Real contract: Afsaznhx6V9Zyuo8r3U2BqaQRQsx6KL3S9vvtKAT8sr4 (devnet)
 */

import { AccessRecord, Chain, Content } from "@/types";
import {
  purchaseContentOnChain,
  checkAccessOnChain,
  registerContentOnChain,
} from "./solana-contract";
import { PublicKey } from "@solana/web3.js";

// In-memory fallback store for Stellar / mock mode
const accessStore: AccessRecord[] = [];

const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

/**
 * Purchase content.
 * Uses real Solana contract if wallet is Solana, mock otherwise.
 */
export async function purchaseContent(
  viewerWallet: string,
  contentId: string,
  chain: Chain,
  solanaWallet?: any, // pass the connected Phantom wallet adapter
  creatorAddress?: string
): Promise<{ success: boolean; txHash: string }> {
  if (chain === "solana" && solanaWallet && creatorAddress) {
    try {
      const creatorPubkey = new PublicKey(creatorAddress);
      return await purchaseContentOnChain(
        solanaWallet,
        contentId,
        creatorPubkey
      );
    } catch (err: any) {
      throw new Error(err?.message || "Transaction failed");
    }
  }

  // Mock fallback (Stellar or dev mode)
  await delay(1500);
  accessStore.push({
    viewerWallet,
    contentId,
    paidAt: Date.now(),
    chain,
  });
  return {
    success: true,
    txHash: "mock_tx_" + Math.random().toString(36).substring(2, 15),
  };
}

/**
 * Check if wallet has access to content.
 * Uses real on-chain read for Solana wallets.
 */
export async function hasAccess(
  viewerWallet: string,
  contentId: string,
  chain?: Chain
): Promise<boolean> {
  if (chain === "solana" || (!chain && viewerWallet.length === 44)) {
    try {
      return await checkAccessOnChain(viewerWallet, contentId);
    } catch {
      // fall through to mock
    }
  }

  // Mock fallback
  await delay(300);
  return accessStore.some(
    (r) => r.viewerWallet === viewerWallet && r.contentId === contentId
  );
}

/**
 * Register content on-chain after Arweave upload.
 */
export async function registerContent(
  content: Omit<Content, "id" | "createdAt">,
  solanaWallet?: any
): Promise<{ success: boolean; contentId: string }> {
  const contentId =
    "content_" + Math.random().toString(36).substring(2, 10);

  if (solanaWallet && content.chains.includes("solana")) {
    try {
      const result = await registerContentOnChain(
        solanaWallet,
        contentId,
        content.title,
        content.videoArweaveId,
        content.priceUsdc,
        content.chains
      );
      return { success: result.success, contentId: result.contentId };
    } catch (err: any) {
      throw new Error(err?.message || "Registration failed");
    }
  }

  // Mock fallback
  await delay(1000);
  return { success: true, contentId };
}
