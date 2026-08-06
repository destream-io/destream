"use client";

import { useState } from "react";
import { Content, Chain } from "@/types";
import { useWallet } from "@/context/WalletContext";
import { purchaseContent } from "@/lib/mock-contract";

interface PaymentModalProps {
  content: Content;
  onClose: () => void;
  onSuccess: (txHash: string) => void;
}

export default function PaymentModal({
  content,
  onClose,
  onSuccess,
}: PaymentModalProps) {
  const { wallet, connect } = useWallet();
  const [selectedChain, setSelectedChain] = useState<Chain>(
    content.chains[0]
  );
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const availableChains = content.chains;

  const handlePay = async () => {
    if (!wallet.connected) {
      try {
        await connect(selectedChain);
      } catch {
        setError("Wallet connection failed. Please try again.");
        return;
      }
    }

    setPaying(true);
    setError(null);
    try {
      const result = await purchaseContent(
        wallet.address!,
        content.id,
        selectedChain,
        wallet.adapter,
        content.creatorWallet
      );
      if (result.success) {
        onSuccess(result.txHash);
      }
    } catch {
      setError("Transaction failed. Please try again.");
    } finally {
      setPaying(false);
    }
  };

  const price =
    selectedChain === "solana"
      ? `${content.priceNative} SOL`
      : `${content.priceNative} XLM`;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 border border-white/10 rounded-2xl p-6 w-full max-w-md shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-white font-semibold text-lg">Unlock Content</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-white transition-colors text-xl"
          >
            ✕
          </button>
        </div>

        {/* Content preview */}
        <div className="bg-white/5 rounded-xl p-4 mb-6 flex gap-4">
          <div className="w-20 h-14 bg-gray-700 rounded-lg overflow-hidden shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={content.thumbnailUrl}
              alt={content.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-white font-medium text-sm line-clamp-1">
              {content.title}
            </h3>
            <p className="text-gray-500 text-xs mt-1">{content.genre}</p>
            <p className="text-green-400 font-semibold text-sm mt-1">
              ${content.priceUsdc.toFixed(2)} USDC
            </p>
          </div>
        </div>

        {/* Chain selector */}
        <div className="mb-6">
          <label className="text-gray-400 text-xs font-medium mb-2 block">
            Pay with
          </label>
          <div className="grid grid-cols-2 gap-2">
            {availableChains.map((chain) => (
              <button
                key={chain}
                onClick={() => setSelectedChain(chain)}
                className={`p-3 rounded-xl border text-sm font-medium transition-all ${
                  selectedChain === chain
                    ? "border-purple-500 bg-purple-500/20 text-white"
                    : "border-white/10 bg-white/5 text-gray-400 hover:border-white/20"
                }`}
              >
                <div className="text-xl mb-1">
                  {chain === "solana" ? "◎" : "✦"}
                </div>
                <div className="capitalize">{chain}</div>
                <div className="text-xs opacity-70 mt-0.5">
                  {chain === "solana"
                    ? `${content.priceNative} SOL`
                    : `${content.priceNative} XLM`}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Privacy notice */}
        <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3 mb-6 text-xs text-blue-300">
          🔒 No account required. Your wallet is your identity. Watch history is
          never stored on-chain.
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 mb-4 text-xs text-red-300">
            {error}
          </div>
        )}

        {/* Pay button */}
        <button
          onClick={handlePay}
          disabled={paying}
          className="w-full bg-purple-600 hover:bg-purple-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition-colors"
        >
          {paying
            ? "Confirming transaction..."
            : wallet.connected
            ? `Pay ${price}`
            : `Connect & Pay ${price}`}
        </button>

        <p className="text-center text-gray-600 text-xs mt-3">
          One-time payment • Permanent access • No subscription
        </p>
      </div>
    </div>
  );
}
