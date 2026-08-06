export type Chain = "solana" | "stellar";

export interface Content {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  videoArweaveId: string;
  videoUrl?: string; // direct URL for public domain / archive.org content
  priceUsdc: number;
  priceNative: number;
  creatorWallet: string;
  chains: Chain[];
  genre: string;
  duration: string;
  createdAt: number;
  year?: number;
  cryptoPick?: boolean; // resonates with crypto/Web3 culture
}

export interface AccessRecord {
  viewerWallet: string;
  contentId: string;
  paidAt: number;
  chain: Chain;
}

export interface CreatorUploadForm {
  title: string;
  description: string;
  genre: string;
  priceUsdc: number;
  chains: Chain[];
  videoFile: File | null;
  thumbnailFile: File | null;
}
