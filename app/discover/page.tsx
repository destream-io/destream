"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { GENRES, MOCK_CONTENT } from "@/lib/mock-data";
import ContentRow from "@/components/ContentRow";

interface ArchiveFilm {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  videoUrl: string;
  priceUsdc: number;
  genre: string;
  duration: string;
  year?: number;
  chains: string[];
  source?: string;
}

const SOURCE_TABS = [
  { key: "all", label: "All Sources", icon: "🌐" },
  { key: "archive", label: "Internet Archive", icon: "🏛️" },
  { key: "youtube", label: "YouTube PD", icon: "▶️" },
  { key: "openculture", label: "Open Culture", icon: "📚" },
];

export default function DiscoverPage() {
  const [films, setFilms] = useState<ArchiveFilm[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [sources, setSources] = useState({ archive: 0, youtube: 0, openculture: 0 });
  const [genre, setGenre] = useState("All");
  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [source, setSource] = useState("all");
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  // Curated rows from local catalog
  const trending = MOCK_CONTENT.slice(0, 10);
  const cryptoPicks = MOCK_CONTENT.filter((c) => c.cryptoPick);
  const newArrivals = MOCK_CONTENT.slice(0, 8);

  const fetchFilms = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page: page.toString(), genre, search, source });
      const res = await fetch(`/api/films?${params}`);
      const data = await res.json();
      setFilms(data.films || []);
      setTotalPages(data.pages || 1);
      setTotal(data.total || 0);
      setSources(data.sources || { archive: 0, youtube: 0, openculture: 0 });
    } catch {
      setFilms([]);
    } finally {
      setLoading(false);
    }
  }, [page, genre, search, source]);

  useEffect(() => { fetchFilms(); }, [fetchFilms]);

  const handleSearch = () => { setSearch(searchInput); setPage(1); };
  const handleGenre = (g: string) => { setGenre(g); setPage(1); };
  const handleSource = (s: string) => { setSource(s); setPage(1); };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

      {/* ── HEADER ──────────────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <h1 className="text-3xl font-bold text-white mb-1">Browse & Discover</h1>
          <p className="text-gray-500 text-sm">
            {MOCK_CONTENT.length} curated picks + {total > 0 ? total.toLocaleString() : "28,000"}+ live from Internet Archive
          </p>
        </div>
        <div className="flex items-center gap-3 text-xs text-gray-600">
          <span className="flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-lg px-3 py-2">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Live on devnet
          </span>
          <span className="bg-white/5 border border-white/10 rounded-lg px-3 py-2">
            ◎ Solana · ✦ Stellar
          </span>
        </div>
      </div>

      {/* ── CURATED ROWS ────────────────────────────────────────────────────── */}
      <ContentRow
        title="Trending Now"
        emoji="🔥"
        contents={trending}
        accentColor="hover:border-orange-500/40"
        badge={(i) => (
          <div className="bg-orange-500/90 text-white text-xs px-1.5 py-0.5 rounded font-bold">
            #{i + 1}
          </div>
        )}
      />
      <ContentRow
        title="Crypto Community Picks"
        emoji="⚡"
        contents={cryptoPicks}
        accentColor="hover:border-cyan-500/40"
        badge={() => (
          <div className="bg-cyan-500/90 text-white text-xs px-1.5 py-0.5 rounded font-bold flex items-center gap-0.5">
            <span>◎</span><span>✦</span>
          </div>
        )}
      />
      <ContentRow
        title="New Arrivals"
        emoji="🆕"
        contents={newArrivals}
        accentColor="hover:border-green-500/40"
        badge={() => (
          <div className="bg-green-500/90 text-white text-xs px-1.5 py-0.5 rounded font-bold">
            NEW
          </div>
        )}
      />

      {/* ── DIVIDER ─────────────────────────────────────────────────────────── */}
      <div className="flex items-center gap-4 mb-8">
        <div className="flex-1 h-px bg-white/10" />
        <span className="text-gray-500 text-sm whitespace-nowrap">28,000+ Public Domain Films</span>
        <div className="flex-1 h-px bg-white/10" />
      </div>

      {/* ── SOURCE TABS ─────────────────────────────────────────────────────── */}
      <div className="flex flex-wrap gap-2 mb-6">
        {SOURCE_TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => handleSource(tab.key)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
              source === tab.key
                ? "bg-purple-600 text-white"
                : "bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10"
            }`}
          >
            <span>{tab.icon}</span>
            <span>{tab.label}</span>
            {tab.key !== "all" && sources[tab.key as keyof typeof sources] > 0 && (
              <span className={`text-xs px-1.5 py-0.5 rounded-full ${source === tab.key ? "bg-white/20" : "bg-white/10"}`}>
                {tab.key === "archive"
                  ? `${(sources.archive / 1000).toFixed(0)}K+`
                  : sources[tab.key as keyof typeof sources]}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* ── SEARCH + GENRE FILTERS ──────────────────────────────────────────── */}
      <div className="space-y-3 mb-8">
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Search films..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-purple-500/50"
          />
          <button
            onClick={handleSearch}
            className="bg-purple-600 hover:bg-purple-500 text-white font-medium px-5 py-2.5 rounded-xl text-sm transition-colors"
          >
            Search
          </button>
        </div>
        <div className="flex flex-wrap gap-2 items-center">
          {GENRES.map((g) => (
            <button
              key={g}
              onClick={() => handleGenre(g)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                genre === g
                  ? "bg-purple-600 text-white"
                  : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white"
              }`}
            >
              {g}
            </button>
          ))}
          {total > 0 && (
            <span className="ml-auto text-gray-500 text-xs">
              {total.toLocaleString()} films
            </span>
          )}
        </div>
      </div>

      {/* ── LIVE GRID ───────────────────────────────────────────────────────── */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {Array.from({ length: 24 }).map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="aspect-[2/3] bg-gray-800 rounded-xl mb-2" />
              <div className="h-3 bg-gray-800 rounded w-3/4 mb-1" />
              <div className="h-3 bg-gray-800 rounded w-1/2" />
            </div>
          ))}
        </div>
      ) : films.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-4xl mb-4">🎬</div>
          <p className="text-gray-500">No films found. Try a different search.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {films.map((film) => (
            <Link
              key={film.id}
              href={film.source === "youtube"
                ? film.videoUrl
                : film.source === "openculture"
                ? film.videoUrl
                : `https://archive.org/details/${film.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <div className="relative rounded-xl overflow-hidden bg-gray-900 border border-white/5 hover:border-purple-500/40 transition-all hover:scale-105 duration-200">
                <div className="relative aspect-[2/3]">
                  <Image
                    src={imgErrors[film.id]
                      ? `https://picsum.photos/seed/${film.id}/270/400`
                      : film.thumbnailUrl}
                    alt={film.title}
                    fill
                    className="object-cover"
                    unoptimized
                    onError={() => setImgErrors((p) => ({ ...p, [film.id]: true }))}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                  {film.year && (
                    <div className="absolute top-2 left-2 bg-black/70 text-gray-300 text-xs px-1.5 py-0.5 rounded font-mono">
                      {film.year}
                    </div>
                  )}
                  <div className="absolute top-2 right-2 bg-purple-600/80 text-white text-xs px-1.5 py-0.5 rounded">
                    {film.genre}
                  </div>
                  {/* Source badge */}
                  <div className="absolute top-2 left-2">
                    {film.source === "youtube" && (
                      <span className="bg-red-600/90 text-white text-xs px-1.5 py-0.5 rounded font-bold">▶️ YT</span>
                    )}
                    {film.source === "openculture" && (
                      <span className="bg-blue-600/90 text-white text-xs px-1.5 py-0.5 rounded font-bold">📚 OC</span>
                    )}
                    {film.source === "archive" && film.year && (
                      <span className="bg-black/70 text-gray-300 text-xs px-1.5 py-0.5 rounded font-mono">{film.year}</span>
                    )}
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-2">
                    <p className="text-white text-xs font-medium line-clamp-2 leading-tight mb-1">
                      {film.title}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-green-400 text-xs font-bold">
                        ${film.priceUsdc.toFixed(2)}
                      </span>
                      <span className="text-gray-500 text-xs">
                        {film.source === "youtube" ? "youtube ↗" : film.source === "openculture" ? "openculture ↗" : "archive ↗"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* ── PAGINATION ──────────────────────────────────────────────────────── */}
      {!loading && totalPages > 1 && (
        <div className="flex items-center justify-center gap-3 mt-12">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="bg-white/5 hover:bg-white/10 disabled:opacity-30 text-white px-4 py-2 rounded-xl text-sm transition-colors"
          >
            ← Prev
          </button>
          <span className="text-gray-400 text-sm">
            Page {page} of {totalPages.toLocaleString()}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="bg-white/5 hover:bg-white/10 disabled:opacity-30 text-white px-4 py-2 rounded-xl text-sm transition-colors"
          >
            Next →
          </button>
        </div>
      )}

      {/* Attribution */}
      <div className="mt-12 text-center text-gray-600 text-xs">
        Content sourced from{" "}
        <a href="https://archive.org" target="_blank" rel="noopener noreferrer" className="text-purple-500/70 hover:text-purple-400">
          Internet Archive
        </a>
        {" "}• All films are public domain •{" "}
        <a href="https://www.openculture.com/freemoviesonline" target="_blank" rel="noopener noreferrer" className="text-purple-500/70 hover:text-purple-400">
          More via Open Culture
        </a>
      </div>
    </div>
  );
}
