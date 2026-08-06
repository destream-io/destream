"use client";

import Link from "next/link";
import Image from "next/image";
import { Content } from "@/types";

interface ContentRowProps {
  title: string;
  emoji: string;
  contents: Content[];
  badge?: (i: number, c: Content) => React.ReactNode;
  accentColor?: string; // tailwind border color class
}

export default function ContentRow({
  title,
  emoji,
  contents,
  badge,
  accentColor = "hover:border-purple-500/40",
}: ContentRowProps) {
  if (contents.length === 0) return null;

  return (
    <div className="mb-12">
      {/* Section header */}
      <div className="flex items-center gap-2 mb-4">
        <span className="text-xl">{emoji}</span>
        <h2 className="text-white font-bold text-xl">{title}</h2>
        <span className="text-gray-600 text-sm ml-1">({contents.length})</span>
      </div>

      {/* Horizontal scroll row */}
      <div className="flex gap-3 overflow-x-auto pb-3 scrollbar-hide -mx-4 px-4">
        {contents.map((c, i) => (
          <Link
            key={c.id}
            href={`/watch/${c.id}`}
            className="group shrink-0 w-32 sm:w-36"
          >
            <div
              className={`relative rounded-xl overflow-hidden bg-gray-900 border border-white/5 ${accentColor} transition-all duration-200 hover:shadow-lg hover:scale-105`}
            >
              <div className="relative aspect-[2/3]">
                <Image
                  src={c.thumbnailUrl}
                  alt={c.title}
                  fill
                  className="object-cover"
                  unoptimized
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                {/* Badge (rank number, NEW, etc.) */}
                {badge && (
                  <div className="absolute top-2 left-2">
                    {badge(i, c)}
                  </div>
                )}

                {/* Chain badge */}
                <div className="absolute top-2 right-2 flex flex-col gap-1">
                  {c.chains.includes("solana") && (
                    <span className="bg-purple-600/90 text-white text-xs px-1 py-0.5 rounded font-medium leading-none">◎</span>
                  )}
                  {c.chains.includes("stellar") && (
                    <span className="bg-blue-600/90 text-white text-xs px-1 py-0.5 rounded font-medium leading-none">✦</span>
                  )}
                </div>

                {/* Title + price */}
                <div className="absolute bottom-0 left-0 right-0 p-2">
                  <p className="text-white text-xs font-medium line-clamp-2 leading-tight mb-1">
                    {c.title}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-green-400 text-xs font-bold">
                      ${c.priceUsdc.toFixed(2)}
                    </span>
                    <span className="text-gray-500 text-xs">{c.duration}</span>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
