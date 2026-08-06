"use client";

import { useState } from "react";
import { useWallet } from "@/context/WalletContext";
import { uploadToArweave, encryptFile } from "@/lib/arweave";
import { registerContent } from "@/lib/mock-contract";
import { Chain, CreatorUploadForm } from "@/types";
import { GENRES } from "@/lib/mock-data";

const GENRE_OPTIONS = GENRES.filter((g) => g !== "All");

const DEFAULT_FORM: CreatorUploadForm = {
  title: "",
  description: "",
  genre: "Documentary",
  priceUsdc: 2.0,
  chains: ["solana"],
  videoFile: null,
  thumbnailFile: null,
};

type UploadStep = "form" | "uploading" | "success";

export default function UploadPage() {
  const { wallet, connect } = useWallet();
  const [form, setForm] = useState<CreatorUploadForm>(DEFAULT_FORM);
  const [step, setStep] = useState<UploadStep>("form");
  const [progress, setProgress] = useState("");
  const [contentId, setContentId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleChainToggle = (chain: Chain) => {
    setForm((prev) => ({
      ...prev,
      chains: prev.chains.includes(chain)
        ? prev.chains.filter((c) => c !== chain)
        : [...prev.chains, chain],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.videoFile || !form.thumbnailFile) {
      setError("Please select both a video and thumbnail file.");
      return;
    }
    if (form.chains.length === 0) {
      setError("Select at least one chain.");
      return;
    }

    if (!wallet.connected) {
      try {
        await connect(form.chains[0]);
      } catch {
        setError("Please connect your wallet first.");
        return;
      }
    }

    setStep("uploading");
    setError(null);

    try {
      // Step 1: Upload thumbnail
      setProgress("Uploading thumbnail to Arweave...");
      const thumbResult = await uploadToArweave(form.thumbnailFile, [
        { name: "Content-Type", value: form.thumbnailFile.type },
        { name: "Type", value: "thumbnail" },
      ]);

      // Step 2: Encrypt video
      setProgress("Encrypting video...");
      const tempContentId = "temp_" + Date.now();
      const { encryptedFile } = await encryptFile(form.videoFile, tempContentId);

      // Step 3: Upload encrypted video
      setProgress("Uploading video to Arweave...");
      const videoResult = await uploadToArweave(encryptedFile, [
        { name: "Content-Type", value: "application/octet-stream" },
        { name: "Type", value: "video" },
      ]);

      // Step 4: Register on-chain
      setProgress("Registering on-chain...");
      const result = await registerContent({
        title: form.title,
        description: form.description,
        thumbnailUrl: `https://arweave.net/${thumbResult.id}`,
        videoArweaveId: videoResult.id,
        priceUsdc: form.priceUsdc,
        priceNative: form.priceUsdc * 0.01, // mock conversion
        creatorWallet: wallet.address || "unknown",
        chains: form.chains,
        genre: form.genre,
        duration: "Unknown",
      });

      setContentId(result.contentId);
      setStep("success");
    } catch (err) {
      console.error(err);
      setError("Upload failed. Please try again.");
      setStep("form");
    }
  };

  if (step === "uploading") {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <div className="text-5xl mb-6 animate-pulse">⬆️</div>
        <h2 className="text-white font-semibold text-xl mb-3">Uploading...</h2>
        <p className="text-gray-400 text-sm">{progress}</p>
        <div className="mt-8 bg-white/5 rounded-full h-1.5">
          <div className="bg-purple-500 h-1.5 rounded-full w-1/2 animate-pulse" />
        </div>
      </div>
    );
  }

  if (step === "success") {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <div className="text-5xl mb-6">🎉</div>
        <h2 className="text-white font-semibold text-2xl mb-3">
          Content Live!
        </h2>
        <p className="text-gray-400 mb-2">
          Your content is now on the decentralized network.
        </p>
        <p className="text-gray-600 text-xs font-mono mb-8">ID: {contentId}</p>
        <div className="flex gap-3 justify-center">
          <a
            href="/"
            className="bg-purple-600 hover:bg-purple-500 text-white font-medium px-6 py-3 rounded-xl transition-colors"
          >
            Browse Catalog
          </a>
          <button
            onClick={() => {
              setStep("form");
              setForm(DEFAULT_FORM);
              setContentId(null);
            }}
            className="bg-white/5 hover:bg-white/10 text-white font-medium px-6 py-3 rounded-xl transition-colors"
          >
            Upload Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white mb-2">Upload Content</h1>
        <p className="text-gray-400 text-sm">
          Your content goes to Arweave. You receive 95% of every purchase
          directly to your wallet.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Title */}
        <div>
          <label className="text-sm text-gray-400 font-medium block mb-2">
            Title
          </label>
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Enter content title"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 text-sm focus:outline-none focus:border-purple-500/50"
          />
        </div>

        {/* Description */}
        <div>
          <label className="text-sm text-gray-400 font-medium block mb-2">
            Description
          </label>
          <textarea
            required
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Describe your content..."
            rows={3}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 text-sm focus:outline-none focus:border-purple-500/50 resize-none"
          />
        </div>

        {/* Genre + Price */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-gray-400 font-medium block mb-2">
              Genre
            </label>
            <select
              value={form.genre}
              onChange={(e) => setForm({ ...form, genre: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-purple-500/50"
            >
              {GENRE_OPTIONS.map((g) => (
                <option key={g} value={g} className="bg-gray-900">
                  {g}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm text-gray-400 font-medium block mb-2">
              Price (USDC)
            </label>
            <input
              type="number"
              required
              min={0.1}
              step={0.1}
              value={form.priceUsdc}
              onChange={(e) =>
                setForm({ ...form, priceUsdc: parseFloat(e.target.value) })
              }
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-purple-500/50"
            />
          </div>
        </div>

        {/* Chains */}
        <div>
          <label className="text-sm text-gray-400 font-medium block mb-2">
            Accept payment on
          </label>
          <div className="grid grid-cols-2 gap-3">
            {(["solana", "stellar"] as Chain[]).map((chain) => (
              <button
                key={chain}
                type="button"
                onClick={() => handleChainToggle(chain)}
                className={`p-4 rounded-xl border text-sm font-medium transition-all text-left ${
                  form.chains.includes(chain)
                    ? "border-purple-500 bg-purple-500/20 text-white"
                    : "border-white/10 bg-white/5 text-gray-400 hover:border-white/20"
                }`}
              >
                <div className="text-2xl mb-1">
                  {chain === "solana" ? "◎" : "✦"}
                </div>
                <div className="capitalize font-semibold">{chain}</div>
                <div className="text-xs opacity-60 mt-0.5">
                  {chain === "solana" ? "SOL / USDC" : "XLM / USDC"}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Thumbnail upload */}
        <div>
          <label className="text-sm text-gray-400 font-medium block mb-2">
            Thumbnail
          </label>
          <label className="block w-full border-2 border-dashed border-white/10 rounded-xl p-6 text-center cursor-pointer hover:border-purple-500/40 transition-colors">
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) =>
                setForm({ ...form, thumbnailFile: e.target.files?.[0] || null })
              }
            />
            {form.thumbnailFile ? (
              <p className="text-green-400 text-sm">✓ {form.thumbnailFile.name}</p>
            ) : (
              <>
                <div className="text-3xl mb-2">🖼️</div>
                <p className="text-gray-500 text-sm">Click to upload thumbnail</p>
                <p className="text-gray-600 text-xs mt-1">JPG, PNG, WebP</p>
              </>
            )}
          </label>
        </div>

        {/* Video upload */}
        <div>
          <label className="text-sm text-gray-400 font-medium block mb-2">
            Video File
          </label>
          <label className="block w-full border-2 border-dashed border-white/10 rounded-xl p-6 text-center cursor-pointer hover:border-purple-500/40 transition-colors">
            <input
              type="file"
              accept="video/*"
              className="hidden"
              onChange={(e) =>
                setForm({ ...form, videoFile: e.target.files?.[0] || null })
              }
            />
            {form.videoFile ? (
              <p className="text-green-400 text-sm">✓ {form.videoFile.name}</p>
            ) : (
              <>
                <div className="text-3xl mb-2">🎬</div>
                <p className="text-gray-500 text-sm">Click to upload video</p>
                <p className="text-gray-600 text-xs mt-1">
                  MP4, MOV, AVI — encrypted before upload
                </p>
              </>
            )}
          </label>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-xs text-red-300">
            {error}
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-purple-600 hover:bg-purple-500 text-white font-semibold py-4 rounded-xl transition-colors text-sm"
        >
          {wallet.connected ? "Upload & Publish" : "Connect Wallet & Upload"}
        </button>

        <p className="text-center text-gray-600 text-xs">
          Video encrypted with Lit Protocol • Stored permanently on Arweave •
          You earn 95% of sales
        </p>
      </form>
    </div>
  );
}
