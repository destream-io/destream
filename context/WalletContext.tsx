"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { Chain } from "@/types";
import { shortenAddress } from "@/lib/wallet";

interface WalletState {
  connected: boolean;
  address: string | null;
  chain: Chain | null;
  adapter: any | null; // raw wallet adapter for signing txs
}

interface WalletContextType {
  wallet: WalletState;
  connecting: boolean;
  connect: (chain: Chain) => Promise<void>;
  disconnect: () => void;
}

const WalletContext = createContext<WalletContextType | null>(null);

export function WalletProvider({ children }: { children: React.ReactNode }) {
  const [wallet, setWallet] = useState<WalletState>({
    connected: false,
    address: null,
    chain: null,
    adapter: null,
  });
  const [connecting, setConnecting] = useState(false);

  const connect = useCallback(async (chain: Chain) => {
    setConnecting(true);
    try {
      if (chain === "solana") {
        const phantom = (window as any)?.solana;
        if (phantom?.isPhantom) {
          const response = await phantom.connect();
          const address = response.publicKey.toString();

          // Build a wallet adapter compatible with AnchorProvider
          const walletAdapter = {
            publicKey: response.publicKey,
            signTransaction: phantom.signTransaction.bind(phantom),
            signAllTransactions: phantom.signAllTransactions.bind(phantom),
          };

          setWallet({
            connected: true,
            address,
            chain: "solana",
            adapter: walletAdapter,
          });
          return;
        }
        // No Phantom — mock for dev
        setWallet({
          connected: true,
          address: "MockSolana" + Math.random().toString(36).substring(2, 10),
          chain: "solana",
          adapter: null,
        });
        return;
      }

      if (chain === "stellar") {
        const freighter = (window as any)?.freighter;
        if (freighter) {
          await freighter.connect();
          const address = await freighter.getPublicKey();
          setWallet({
            connected: true,
            address,
            chain: "stellar",
            adapter: freighter,
          });
          return;
        }
        // No Freighter — mock for dev
        setWallet({
          connected: true,
          address: "MockStellar" + Math.random().toString(36).substring(2, 10),
          chain: "stellar",
          adapter: null,
        });
      }
    } catch (err) {
      console.error("Wallet connection failed:", err);
      throw err;
    } finally {
      setConnecting(false);
    }
  }, []);

  const disconnect = useCallback(() => {
    setWallet({ connected: false, address: null, chain: null, adapter: null });
  }, []);

  return (
    <WalletContext.Provider value={{ wallet, connecting, connect, disconnect }}>
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const ctx = useContext(WalletContext);
  if (!ctx) throw new Error("useWallet must be used inside WalletProvider");
  return ctx;
}

export { shortenAddress };
