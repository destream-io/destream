"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { MOCK_CONTENT } from "@/lib/mock-data";
import { hasAccess } from "@/lib/mock-contract";
import { decryptAndGetVideoUrl } from "@/lib/arweave";
import { useWallet } from "@/context/WalletContext";
import PaymentModal from "@/components/PaymentModal";
import { Content } from "@/types";

export default function WatchPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { wallet } = useWallet();
  const router = useRouter();

  const [content, setContent] = useState<Content | null>(null);
  const [hasAccessState, setHasAccessState] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [showPayModal, setShowPayModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadingVideo, setLoadingVideo] = useState(false);

  // Load content
  useEffect(() => {
    const found = MOCK_CONTENT.find((c) => c.id === id);
    if (!found) {
      router.push("/");
      return;
    }
    setContent(found);
    setLoading(false);
  }, [id, router]);

  // Check access when wallet connects
  useEffect(() => {
    if (!wallet.connected || !wallet.address || !content) return;
    hasAccess(wallet.address, content.id, wallet.chain ?? undefined).then(setHasAccessState);
  }, [wallet, content]);

  // Load video when access confirmed
  useEffect(() => {
    if (!hasAccessState || !content || !wallet.address) return;
    setLoadingVideo(true);
    // Use direct video URL if available (archive.org), otherwise decrypt from Arweave
    if (content.videoUrl) {
      setVideoUrl(content.videoUrl);
      setLoadingVideo(false);
    } else {
      decryptAndGetVideoUrl(content.videoArweaveId, wallet.address, content.id)
        .then(setVideoUrl)
        .finally(() => setLoadingVideo(false));
    }
  }, [hasAccessState, content, wallet.address]);

  const handlePaySuccess = async (txHash: string) => {
    setShowPayModal(false);
    console.log("Payment confirmed:", txHash);
    if (wallet.address && content) {
      const access = await hasAccess(wallet.address, content.id, wallet.chain ?? undefined);
      setHasAccessState(access);
    }
  };

  if (loading || !content) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Video player area */}
      <div className="relative aspect-video bg-gray-900 rounded-2xl overflow-hidden mb-8 border border-white/5">
        {hasAccessState && videoUrl ? (
          <video
            src={videoUrl}
            controls
            autoPlay
            className="w-full h-full"
            poster={content.thumbnailUrl}
          />
        ) : loadingVideo ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-4xl mb-3 animate-pulse">🔓</div>
              <p className="text-gray-400">Decrypting content...</p>
            </div>
          </div>
        ) : (
          <div className="absolute inset-0">
            {/* Blurred thumbnail as background */}
            <Image
              src={content.thumbnailUrl}
              alt={content.title}
              fill
              className="object-cover blur-sm opacity-30"
              unoptimized
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">🔒</div>
                <h3 className="text-white font-semibold text-xl mb-2">
                  Unlock to Watch
                </h3>
                <p className="text-gray-400 text-sm mb-6">
                  One-time payment of{" "}
                  <span className="text-green-400 font-semibold">
                    ${content.priceUsdc.toFixed(2)} USDC
                  </span>
                </p>
                <button
                  onClick={() => setShowPayModal(true)}
                  className="bg-purple-600 hover:bg-purple-500 text-white font-semibold px-8 py-3 rounded-xl transition-colors"
                >
                  Pay & Watch
                </button>
                <p className="text-gray-600 text-xs mt-3">
                  No account required • Permanent access
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Content info */}
      <div className="flex flex-col sm:flex-row gap-6">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs text-gray-500 bg-white/5 px-2 py-1 rounded-full">
              {content.genre}
            </span>
            <span className="text-xs text-gray-500">{content.duration}</span>
          </div>
          <h1 className="text-2xl font-bold text-white mb-3">{content.title}</h1>
          <p className="text-gray-400 leading-relaxed">{content.description}</p>

          {/* Chain availability */}
          <div className="flex gap-2 mt-4">
            <span className="text-xs text-gray-500">Available on:</span>
            {content.chains.includes("solana") && (
              <span className="text-xs bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded-full">
                ◎ Solana
              </span>
            )}
            {content.chains.includes("stellar") && (
              <span className="text-xs bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded-full">
                ✦ Stellar
              </span>
            )}
          </div>
        </div>

        {/* Price card */}
        {!hasAccessState && (
          <div className="bg-gray-900 border border-white/10 rounded-xl p-5 w-full sm:w-64 h-fit">
            <div className="text-3xl font-bold text-green-400 mb-1">
              ${content.priceUsdc.toFixed(2)}
            </div>
            <div className="text-gray-500 text-sm mb-4">one-time • USDC</div>
            <button
              onClick={() => setShowPayModal(true)}
              className="w-full bg-purple-600 hover:bg-purple-500 text-white font-semibold py-3 rounded-xl transition-colors"
            >
              Unlock Now
            </button>
            <div className="mt-4 space-y-2 text-xs text-gray-500">
              <div className="flex items-center gap-2">
                <span>✓</span> No account needed
              </div>
              <div className="flex items-center gap-2">
                <span>✓</span> Permanent access
              </div>
              <div className="flex items-center gap-2">
                <span>✓</span> Stored on Arweave
              </div>
              <div className="flex items-center gap-2">
                <span>✓</span> 95% goes to creator
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Payment modal */}
      {showPayModal && (
        <PaymentModal
          content={content}
          onClose={() => setShowPayModal(false)}
          onSuccess={handlePaySuccess}
        />
      )}
    </div>
  );
}
