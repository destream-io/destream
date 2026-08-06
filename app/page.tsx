"use client";

import Link from "next/link";
import Image from "next/image";
import { MOCK_CONTENT } from "@/lib/mock-data";

const featured = MOCK_CONTENT.slice(0, 6);

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-950 overflow-hidden">

      {/* ── HERO ────────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 text-center">

        {/* Background poster collage */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 grid grid-cols-6 gap-1 opacity-20 scale-110 rotate-3">
            {MOCK_CONTENT.slice(0, 24).map((c) => (
              <div key={c.id} className="relative aspect-[2/3] rounded overflow-hidden">
                <Image src={c.thumbnailUrl} alt="" fill className="object-cover" unoptimized />
              </div>
            ))}
          </div>
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-gray-950/80 via-gray-950/60 to-gray-950" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-4xl mx-auto">
          {/* Logo */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <span className="text-5xl">🎬</span>
            <span className="text-5xl font-black text-white tracking-tight">DeStream</span>
          </div>

          {/* Tagline */}
          <h1 className="text-4xl sm:text-6xl font-black text-white mb-6 leading-tight">
            Watch anything.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400">
              Own your privacy.
            </span>
          </h1>

          <p className="text-gray-300 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            The first decentralized streaming platform on Solana and Stellar.
            No account. No tracking. Pay once with crypto, watch forever.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link
              href="/browse"
              className="bg-purple-600 hover:bg-purple-500 text-white font-bold px-8 py-4 rounded-2xl text-lg transition-all hover:scale-105 hover:shadow-lg hover:shadow-purple-500/30"
            >
              Browse Films →
            </Link>
            <Link
              href="/upload"
              className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold px-8 py-4 rounded-2xl text-lg transition-all hover:scale-105 backdrop-blur-sm"
            >
              Upload Content
            </Link>
          </div>

          {/* Quick stats ticker */}
          <div className="overflow-hidden py-2 bg-white/5 backdrop-blur-sm rounded-full border border-white/10">
            <div className="animate-marquee whitespace-nowrap inline-block">
              <span className="mx-6 text-gray-400 text-sm">
                🎬 {MOCK_CONTENT.length}+ films available
              </span>
              <span className="mx-6 text-gray-400 text-sm">
                ⚡ From $0.05 per watch
              </span>
              <span className="mx-6 text-gray-400 text-sm">
                🔒 Zero accounts needed
              </span>
              <span className="mx-6 text-gray-400 text-sm">
                ◎ Solana + ✦ Stellar
              </span>
              <span className="mx-6 text-gray-400 text-sm">
                ♾️ Stored on Arweave forever
              </span>
              <span className="mx-6 text-gray-400 text-sm">
                💸 95% goes to creators
              </span>
              {/* Duplicate for seamless loop */}
              <span className="mx-6 text-gray-400 text-sm">
                🎬 {MOCK_CONTENT.length}+ films available
              </span>
              <span className="mx-6 text-gray-400 text-sm">
                ⚡ From $0.05 per watch
              </span>
              <span className="mx-6 text-gray-400 text-sm">
                🔒 Zero accounts needed
              </span>
              <span className="mx-6 text-gray-400 text-sm">
                ◎ Solana + ✦ Stellar
              </span>
              <span className="mx-6 text-gray-400 text-sm">
                ♾️ Stored on Arweave forever
              </span>
              <span className="mx-6 text-gray-400 text-sm">
                💸 95% goes to creators
              </span>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-gray-500 text-sm flex flex-col items-center gap-1">
          <span>Scroll to explore</span>
          <span>↓</span>
        </div>
      </section>

      {/* ── HOW IT WORKS ────────────────────────────────────────────────────── */}
      <section className="py-24 px-4 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-white text-center mb-16">
          How it works
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {[
            {
              step: "01",
              icon: "🔗",
              title: "Connect your wallet",
              desc: "Use Phantom (Solana) or Freighter (Stellar). No email, no password, no account.",
              color: "from-purple-500/20 to-transparent",
            },
            {
              step: "02",
              icon: "⚡",
              title: "Pay once",
              desc: "Pay as little as $0.05 in SOL or XLM. Your payment goes 95% to the creator instantly.",
              color: "from-pink-500/20 to-transparent",
            },
            {
              step: "03",
              icon: "♾️",
              title: "Watch forever",
              desc: "Content stored on Arweave — permanent, decentralized. Your access is on-chain forever.",
              color: "from-blue-500/20 to-transparent",
            },
          ].map((s) => (
            <div
              key={s.step}
              className={`bg-gradient-to-b ${s.color} border border-white/10 rounded-2xl p-6`}
            >
              <div className="text-xs text-gray-600 font-bold mb-3">{s.step}</div>
              <div className="text-4xl mb-4">{s.icon}</div>
              <h3 className="text-white font-bold text-lg mb-2">{s.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURED FILMS ──────────────────────────────────────────────────── */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-4">
            Featured on DeStream
          </h2>
          <p className="text-gray-500 text-center mb-12">
            Public domain classics. Permanently stored. Pay once.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {featured.map((c) => (
              <Link key={c.id} href={`/watch/${c.id}`} className="group block">
                <div className="relative rounded-xl overflow-hidden border border-white/5 hover:border-purple-500/40 transition-all hover:scale-105 duration-200">
                  <div className="relative aspect-[2/3]">
                    <Image src={c.thumbnailUrl} alt={c.title} fill className="object-cover" unoptimized />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    <div className="absolute bottom-2 left-2 right-2">
                      <p className="text-white text-xs font-medium line-clamp-2 leading-tight">{c.title}</p>
                      <p className="text-green-400 text-xs font-bold mt-0.5">${c.priceUsdc.toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/browse"
              className="inline-block bg-purple-600 hover:bg-purple-500 text-white font-bold px-8 py-3 rounded-xl transition-all hover:scale-105"
            >
              View all {MOCK_CONTENT.length} films →
            </Link>
          </div>
        </div>
      </section>

      {/* ── WHY DESTREAM ────────────────────────────────────────────────────── */}
      <section className="py-24 px-4 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-white text-center mb-16">
          Why DeStream?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {[
            { icon: "🔒", title: "Total Privacy", desc: "No email. No name. No tracking. Your wallet is your identity. Watch history never leaves your device." },
            { icon: "💸", title: "Creators get paid", desc: "95% of every payment goes directly to the creator's wallet. No middleman taking 30–50% like Netflix or YouTube." },
            { icon: "♾️", title: "Content lives forever", desc: "Videos stored on Arweave — a permanent, decentralized network. No takedowns, no server shutdowns." },
            { icon: "🌍", title: "Global access", desc: "Solana for crypto-native users. Stellar for emerging markets. Anyone with a wallet can watch anything." },
          ].map((f) => (
            <div key={f.title} className="flex gap-4 bg-white/5 border border-white/10 rounded-2xl p-6">
              <span className="text-3xl shrink-0">{f.icon}</span>
              <div>
                <h3 className="text-white font-bold mb-1">{f.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FINAL CTA ───────────────────────────────────────────────────────── */}
      <section className="py-24 px-4 text-center">
        <div className="max-w-2xl mx-auto bg-gradient-to-br from-purple-900/40 to-blue-900/40 border border-purple-500/20 rounded-3xl p-12">
          <div className="text-5xl mb-6">🎬</div>
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to watch?
          </h2>
          <p className="text-gray-400 mb-8">
            No signup. No subscription. Just connect your wallet and pay per film.
          </p>
          <Link
            href="/browse"
            className="inline-block bg-purple-600 hover:bg-purple-500 text-white font-bold px-10 py-4 rounded-2xl text-lg transition-all hover:scale-105 hover:shadow-lg hover:shadow-purple-500/30"
          >
            Start Watching →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 px-4 text-center text-gray-600 text-sm">
        <div className="flex items-center justify-center gap-2 mb-2">
          <span>🎬</span>
          <span className="font-bold text-gray-400">DeStream</span>
        </div>
        <p>Decentralized streaming on Solana + Stellar • Content stored on Arweave</p>
        <p className="mt-1">Smart contract: <span className="font-mono text-purple-500/70">Afsaznhx6V9Zyuo8r3U2BqaQRQsx6KL3S9vvtKAT8sr4</span></p>
      </footer>

    </div>
  );
}
