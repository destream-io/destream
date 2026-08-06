"use client";

import Link from "next/link";
import { useState } from "react";
import { useWallet } from "@/context/WalletContext";
import { shortenAddress } from "@/lib/wallet";
import { Chain } from "@/types";
import NotificationBell from "./NotificationBell";

export default function Navbar() {
  const { wallet, connecting, connect, disconnect } = useWallet();
  const [showChainPicker, setShowChainPicker] = useState(false);

  const handleConnect = async (chain: Chain) => {
    setShowChainPicker(false);
    await connect(chain);
  };

  return (
    <nav className="border-b border-white/10 bg-black/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🎬</span>
            <span className="font-bold text-white text-lg tracking-tight">
              DeStream
            </span>
            <span className="text-xs text-purple-400 font-medium bg-purple-400/10 px-2 py-0.5 rounded-full">
              decentralized
            </span>
          </Link>

          {/* Nav links */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/discover" className="text-gray-400 hover:text-white text-sm transition-colors">Browse</Link>
            <Link href="/upload" className="text-gray-400 hover:text-white text-sm transition-colors">Upload</Link>
            <Link href="/library" className="text-gray-400 hover:text-white text-sm transition-colors">My Library</Link>
          </div>

          {/* Wallet button */}
          <div className="flex items-center gap-2">
            <NotificationBell />
            {wallet.connected ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-3 py-1.5">
                  <span className="text-xs">
                    {wallet.chain === "solana" ? "◎" : "✦"}
                  </span>
                  <span className="text-sm text-gray-300 font-mono">
                    {shortenAddress(wallet.address!)}
                  </span>
                </div>
                <button
                  onClick={disconnect}
                  className="text-xs text-gray-500 hover:text-red-400 transition-colors"
                >
                  Disconnect
                </button>
              </div>
            ) : (
              <div className="relative">
                <button
                  onClick={() => setShowChainPicker(!showChainPicker)}
                  disabled={connecting}
                  className="bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
                >
                  {connecting ? "Connecting..." : "Connect Wallet"}
                </button>
                {showChainPicker && (
                  <div className="absolute right-0 top-12 bg-gray-900 border border-white/10 rounded-xl shadow-2xl p-2 w-48 z-50">
                    <p className="text-xs text-gray-500 px-3 py-1 mb-1">
                      Select chain
                    </p>
                    <button
                      onClick={() => handleConnect("solana")}
                      className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-white/5 text-sm text-white flex items-center gap-3 transition-colors"
                    >
                      <span className="text-lg">◎</span>
                      <div>
                        <div className="font-medium">Solana</div>
                        <div className="text-xs text-gray-500">
                          Phantom wallet
                        </div>
                      </div>
                    </button>
                    <button
                      onClick={() => handleConnect("stellar")}
                      className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-white/5 text-sm text-white flex items-center gap-3 transition-colors"
                    >
                      <span className="text-lg">✦</span>
                      <div>
                        <div className="font-medium">Stellar</div>
                        <div className="text-xs text-gray-500">
                          Freighter wallet
                        </div>
                      </div>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
