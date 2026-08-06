/**
 * Real Solana contract integration.
 * Talks directly to the deployed DeStream program on devnet:
 * Program ID: Afsaznhx6V9Zyuo8r3U2BqaQRQsx6KL3S9vvtKAT8sr4
 */

import {
  Connection,
  PublicKey,
  SystemProgram,
  clusterApiUrl,
} from "@solana/web3.js";
import { AnchorProvider, Program, BN, setProvider } from "@coral-xyz/anchor";
import { IDL } from "./idl";
import { Chain, Content } from "@/types";

export const PROGRAM_ID = new PublicKey(
  "Afsaznhx6V9Zyuo8r3U2BqaQRQsx6KL3S9vvtKAT8sr4"
);

// Platform fee collector — replace with your own wallet address
export const FEE_COLLECTOR = new PublicKey(
  "Afsaznhx6V9Zyuo8r3U2BqaQRQsx6KL3S9vvtKAT8sr4" // using program ID as placeholder
);

export const CONNECTION = new Connection(clusterApiUrl("devnet"), "confirmed");

/**
 * Get the Anchor program instance using the connected wallet.
 */
function getProgram(wallet: any) {
  const provider = new AnchorProvider(CONNECTION, wallet, {
    commitment: "confirmed",
  });
  setProvider(provider);
  return new Program(IDL as any, provider);
}

/**
 * Derive the PDA (Program Derived Address) for a content account.
 */
export async function getContentPDA(
  creatorPubkey: PublicKey,
  contentId: string
): Promise<[PublicKey, number]> {
  return PublicKey.findProgramAddressSync(
    [
      Buffer.from("content"),
      creatorPubkey.toBuffer(),
      Buffer.from(contentId),
    ],
    PROGRAM_ID
  );
}

/**
 * Derive the PDA for an access record.
 */
export async function getAccessPDA(
  viewerPubkey: PublicKey,
  contentId: string
): Promise<[PublicKey, number]> {
  return PublicKey.findProgramAddressSync(
    [
      Buffer.from("access"),
      viewerPubkey.toBuffer(),
      Buffer.from(contentId),
    ],
    PROGRAM_ID
  );
}

/**
 * Register content on-chain (creator calls this after Arweave upload).
 */
export async function registerContentOnChain(
  wallet: any,
  contentId: string,
  title: string,
  arweaveId: string,
  priceUsdc: number, // in dollars e.g. 2.5
  chains: Chain[]
): Promise<{ success: boolean; contentId: string; txHash: string }> {
  const program = getProgram(wallet);
  const creatorPubkey = new PublicKey(wallet.publicKey);

  const [contentPDA] = await getContentPDA(creatorPubkey, contentId);

  // Convert price to micro-USDC (6 decimals)
  const priceInMicroUsdc = new BN(Math.floor(priceUsdc * 1_000_000));

  // chains bitmask: 1=solana, 2=stellar, 3=both
  const chainsBitmask =
    chains.includes("solana") && chains.includes("stellar")
      ? 3
      : chains.includes("solana")
      ? 1
      : 2;

  const tx = await program.methods
    .registerContent(
      contentId,
      title,
      arweaveId,
      priceInMicroUsdc,
      chainsBitmask
    )
    .accounts({
      content: contentPDA,
      creator: creatorPubkey,
      systemProgram: SystemProgram.programId,
    })
    .rpc();

  return { success: true, contentId, txHash: tx };
}

/**
 * Purchase content on-chain.
 * Sends SOL to creator (95%) and fee collector (5%).
 */
export async function purchaseContentOnChain(
  wallet: any,
  contentId: string,
  creatorPubkey: PublicKey
): Promise<{ success: boolean; txHash: string }> {
  const program = getProgram(wallet);
  const viewerPubkey = new PublicKey(wallet.publicKey);

  const [contentPDA] = await getContentPDA(creatorPubkey, contentId);
  const [accessPDA] = await getAccessPDA(viewerPubkey, contentId);

  const tx = await program.methods
    .purchaseContent(contentId)
    .accounts({
      content: contentPDA,
      accessRecord: accessPDA,
      viewer: viewerPubkey,
      creatorAccount: creatorPubkey,
      feeCollector: FEE_COLLECTOR,
      systemProgram: SystemProgram.programId,
    })
    .rpc();

  return { success: true, txHash: tx };
}

/**
 * Check if a viewer has on-chain access to a content item.
 * Reads the AccessRecord PDA — no transaction needed.
 */
export async function checkAccessOnChain(
  viewerAddress: string,
  contentId: string
): Promise<boolean> {
  try {
    const viewerPubkey = new PublicKey(viewerAddress);
    const [accessPDA] = await getAccessPDA(viewerPubkey, contentId);

    // Fetch the account directly — no wallet needed for reads
    const accountInfo = await CONNECTION.getAccountInfo(accessPDA);
    if (!accountInfo) return false;

    // Decode using a read-only provider
    const readonlyWallet = {
      publicKey: viewerPubkey,
      signTransaction: async (tx: any) => tx,
      signAllTransactions: async (txs: any[]) => txs,
    };
    const provider = new AnchorProvider(CONNECTION, readonlyWallet, {
      commitment: "confirmed",
    });
    const program = new Program(IDL as any, provider);
    const record = await (program.account as any).accessRecord.fetch(accessPDA);
    return record.hasAccess === true;
  } catch {
    // Account doesn't exist = no access
    return false;
  }
}

/**
 * Fetch all content registered on-chain by a creator.
 */
export async function fetchCreatorContent(
  creatorAddress: string
): Promise<Content[]> {
  try {
    const provider = new AnchorProvider(CONNECTION, {
      publicKey: new PublicKey("11111111111111111111111111111111"),
      signTransaction: async (tx: any) => tx,
      signAllTransactions: async (txs: any[]) => txs,
    }, {
      commitment: "confirmed",
    });
    const program = new Program(IDL as any, provider);

    const accounts = await (program.account as any).contentAccount.all([
      {
        memcmp: {
          offset: 8 + 4 + 32 + 4 + 100 + 4 + 64 + 8 + 1, // offset to creator field
          bytes: creatorAddress,
        },
      },
    ]);

    return accounts.map((a: any) => ({
      id: a.account.contentId,
      title: a.account.title,
      description: "",
      thumbnailUrl: "",
      videoArweaveId: a.account.arweaveId,
      priceUsdc: a.account.priceUsdc.toNumber() / 1_000_000,
      priceNative: a.account.priceUsdc.toNumber() / 1_000_000 / 100,
      creatorWallet: a.account.creator.toString(),
      chains:
        a.account.chains === 3
          ? ["solana", "stellar"]
          : a.account.chains === 1
          ? ["solana"]
          : ["stellar"],
      genre: "Unknown",
      duration: "Unknown",
      createdAt: a.account.createdAt.toNumber() * 1000,
    }));
  } catch {
    return [];
  }
}
