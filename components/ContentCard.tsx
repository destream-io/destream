"use client";

import Link from "next/link";
import Image from "next/image";
import { Content } from "@/types";

interface ContentCardProps {
  content: Content;
}

export default function ContentCard({ content }: ContentCardProps) {
  return (
    <Link href={`/watch/${content.id}`} className="group block">
      <div className="rounded-xl overflow-hidden bg-gray-900 border border-white/5 hover:border-purple-500/40 transition-all duration-200 hover:shadow-lg hover:shadow-purple-500/10">
        {/* Thumbnail */}
        <div className="relative aspect-video bg-gray-800 overflow-hidden">
          <Image
            src={content.thumbnailUrl}
            alt={content.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            unoptimized
          />
          {/* Duration badge */}
          <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-0.5 rounded font-mono">
            {content.duration}
          </div>
          {/* Chain badges */}
          <div className="absolute top-2 left-2 flex gap-1">
            {content.chains.includes("solana") && (
              <span className="bg-purple-600/90 text-white text-xs px-2 py-0.5 rounded-full font-medium">
                ◎ SOL
              </span>
            )}
            {content.chains.includes("stellar") && (
              <span className="bg-blue-600/90 text-white text-xs px-2 py-0.5 rounded-full font-medium">
                ✦ XLM
              </span>
            )}
          </div>
        </div>

        {/* Info */}
        <div className="p-4">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <h3 className="text-white font-medium text-sm line-clamp-1 group-hover:text-purple-300 transition-colors">
                {content.title}
              </h3>
              <p className="text-gray-500 text-xs mt-0.5">{content.genre}{content.year ? ` • ${content.year}` : ""}</p>
            </div>
            <div className="text-right shrink-0">
              <div className="text-green-400 font-semibold text-sm">
                ${content.priceUsdc.toFixed(2)}
              </div>
              <div className="text-gray-600 text-xs">USDC</div>
            </div>
          </div>
          <p className="text-gray-500 text-xs mt-2 line-clamp-2 leading-relaxed">
            {content.description}
          </p>
        </div>
      </div>
    </Link>
  );
}
