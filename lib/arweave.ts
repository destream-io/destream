/**
 * Arweave utilities — upload and fetch content.
 * Uses mock responses in dev mode. Replace with real Arweave/Bundlr calls.
 */

const ARWEAVE_GATEWAY = "https://arweave.net";

/**
 * Upload a file to Arweave.
 * Real version: uses Bundlr/Turbo SDK to upload with wallet signing.
 */
export async function uploadToArweave(
  file: File,
  tags: { name: string; value: string }[]
): Promise<{ id: string; url: string }> {
  // Mock upload — simulate delay
  await new Promise((res) => setTimeout(res, 2000));

  const mockId = "arweave_" + Math.random().toString(36).substring(2, 18);
  return {
    id: mockId,
    url: `${ARWEAVE_GATEWAY}/${mockId}`,
  };
}

/**
 * Get the streaming URL for a video stored on Arweave.
 * In production, this URL is only returned after verifying on-chain access.
 */
export function getArweaveUrl(arweaveId: string): string {
  return `${ARWEAVE_GATEWAY}/${arweaveId}`;
}

/**
 * Encrypt a file before uploading to Arweave using Lit Protocol.
 * Real version: uses @lit-protocol/lit-node-client to encrypt with access conditions.
 * Mock version: just returns the file as-is.
 */
export async function encryptFile(
  file: File,
  _contentId: string
): Promise<{ encryptedFile: File; encryptedSymmetricKey: string }> {
  // Mock encryption
  await new Promise((res) => setTimeout(res, 500));
  return {
    encryptedFile: file,
    encryptedSymmetricKey: "mock_encrypted_key_" + Math.random().toString(36).substring(2, 10),
  };
}

/**
 * Decrypt a video from Arweave using Lit Protocol.
 * Real version: verifies on-chain access condition, then decrypts.
 * Mock version: just returns the Arweave URL directly.
 */
export async function decryptAndGetVideoUrl(
  arweaveId: string,
  _viewerWallet: string,
  _contentId: string
): Promise<string> {
  // Mock decryption — in production this verifies on-chain access first
  await new Promise((res) => setTimeout(res, 800));
  return getArweaveUrl(arweaveId);
}
