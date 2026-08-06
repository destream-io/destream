/**
 * IDL — Interface Definition Language for the DeStream Anchor program.
 * Generated from the deployed contract at:
 * Afsaznhx6V9Zyuo8r3U2BqaQRQsx6KL3S9vvtKAT8sr4
 */
export const IDL = {
  version: "0.1.0",
  name: "destream",
  instructions: [
    {
      name: "registerContent",
      accounts: [
        { name: "content", isMut: true, isSigner: false },
        { name: "creator", isMut: true, isSigner: true },
        { name: "systemProgram", isMut: false, isSigner: false },
      ],
      args: [
        { name: "contentId", type: "string" },
        { name: "title", type: "string" },
        { name: "arweaveId", type: "string" },
        { name: "priceUsdc", type: "u64" },
        { name: "chains", type: "u8" },
      ],
    },
    {
      name: "purchaseContent",
      accounts: [
        { name: "content", isMut: true, isSigner: false },
        { name: "accessRecord", isMut: true, isSigner: false },
        { name: "viewer", isMut: true, isSigner: true },
        { name: "creatorAccount", isMut: true, isSigner: false },
        { name: "feeCollector", isMut: true, isSigner: false },
        { name: "systemProgram", isMut: false, isSigner: false },
      ],
      args: [{ name: "contentId", type: "string" }],
    },
    {
      name: "checkAccess",
      accounts: [
        { name: "accessRecord", isMut: false, isSigner: false },
        { name: "viewer", isMut: false, isSigner: true },
      ],
      args: [{ name: "contentId", type: "string" }],
      returns: "bool",
    },
  ],
  accounts: [
    {
      name: "ContentAccount",
      type: {
        kind: "struct",
        fields: [
          { name: "contentId", type: "string" },
          { name: "title", type: "string" },
          { name: "arweaveId", type: "string" },
          { name: "priceUsdc", type: "u64" },
          { name: "chains", type: "u8" },
          { name: "creator", type: "publicKey" },
          { name: "createdAt", type: "i64" },
          { name: "totalPurchases", type: "u64" },
        ],
      },
    },
    {
      name: "AccessRecord",
      type: {
        kind: "struct",
        fields: [
          { name: "viewer", type: "publicKey" },
          { name: "contentId", type: "string" },
          { name: "hasAccess", type: "bool" },
          { name: "paidAt", type: "i64" },
          { name: "amountPaid", type: "u64" },
        ],
      },
    },
  ],
  errors: [
    { code: 6000, name: "ContentIdTooLong", msg: "Content ID must be 32 characters or less" },
    { code: 6001, name: "TitleTooLong", msg: "Title must be 100 characters or less" },
    { code: 6002, name: "ArweaveIdTooLong", msg: "Arweave ID must be 64 characters or less" },
    { code: 6003, name: "PriceMustBePositive", msg: "Price must be greater than zero" },
    { code: 6004, name: "ContentMismatch", msg: "Content ID does not match" },
    { code: 6005, name: "AlreadyPurchased", msg: "Viewer already has access to this content" },
    { code: 6006, name: "InvalidCreator", msg: "Creator account does not match content record" },
  ],
} as const;
