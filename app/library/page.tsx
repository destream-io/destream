"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useWallet } from "@/context/WalletContext";
import { hasAccess } from "@/lib/mock-contract";
import { MOCK_CONTENT } from "@/lib/mock-data";
import { Content } from "@/types";

export default function LibraryPage() {
  const { wallet, connect } = useWallet();
  const [owned, setOwned] = useState<Content[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!wallet.connected || !wallet.address) return;
    setLoading(true);

    Promise.all(
      MOCK_CONTENT.map(async (c) => {
        const access = await hasAccess(wallet.address!, c.id, wallet.chain ?? undefined);
        return access ? c : null;
      })
    )
      .then((results) => {
        setOwned(results.filter(Boolean) as Content[]);
      })
      .finally(() => setLoading(false));
  }, [wallet]);

  if (!wallet.connected) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <div className="text-5xl mb-6">🔐</div>
        <h2 className="text-white font-semibold text-xl mb-3">
          Connect Your Wallet
        </h2>
        <p className="text-gray-400 text-sm mb-8">
          Your library is tied to your wallet address. No account needed.
        </p>
        <div className="flex gap-3 justify-center">
          <button
            onClick={() => connect("solana")}
            className="bg-purple-600 hover:bg-purple-500 text-white font-medium px-6 py-3 rounded-xl transition-colors"
          >
            ◎ Connect Solana
          </button>
          <button
            onClick={() => connect("stellar")}
            className="bg-blue-600 hover:bg-blue-500 text-white font-medium px-6 py-3 rounded-xl transition-colors"
          >
            ✦ Connect Stellar
          </button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p className="text-gray-500">Loading your library...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white mb-1">My Library</h1>
        <p className="text-gray-500 text-sm">
          Content you&apos;ve unlocked — available forever.
        </p>
      </div>

      {owned.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-5xl mb-4">🎬</div>
          <p className="text-gray-500 mb-6">No content unlocked yet.</p>
          <Link
            href="/browse"
            className="bg-purple-600 hover:bg-purple-500 text-white font-medium px-6 py-3 rounded-xl transition-colors"
          >
            Browse Catalog
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {owned.map((content) => (
            <Link
              key={content.id}
              href={`/watch/${content.id}`}
              className="group block bg-gray-900 border border-white/5 hover:border-green-500/30 rounded-xl overflow-hidden transition-all"
            >
              <div className="relative aspect-video">
                <Image
                  src={content.thumbnailUrl}
                  alt={content.title}
                  fill
                  className="object-cover"
                  unoptimized
                />
                <div className="absolute top-2 right-2 bg-green-500/90 text-white text-xs px-2 py-0.5 rounded-full font-medium">
                  ✓ Unlocked
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-white font-medium text-sm group-hover:text-green-300 transition-colors">
                  {content.title}
                </h3>
                <p className="text-gray-500 text-xs mt-1">{content.genre} • {content.duration}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
