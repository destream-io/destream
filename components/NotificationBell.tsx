"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { MOCK_CONTENT } from "@/lib/mock-data";

interface Notification {
  id: string;
  type: "new" | "trending";
  message: string;
  contentId: string;
  time: string;
  read: boolean;
}

// Generate notifications — deterministic, no Date.now() during render
function generateNotifications(): Notification[] {
  const newContent = MOCK_CONTENT
    .slice(0, 5)
    .map((c) => ({
      id: `new-${c.id}`,
      type: "new" as const,
      message: `New: "${c.title}" just added`,
      contentId: c.id,
      time: "Just now",
      read: false,
    }));

  const trending = MOCK_CONTENT
    .slice(0, 3)
    .map((c) => ({
      id: `trending-${c.id}`,
      type: "trending" as const,
      message: `🔥 Trending: "${c.title}"`,
      contentId: c.id,
      time: "Today",
      read: false,
    }));

  return [...newContent, ...trending];
}

export default function NotificationBell() {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setNotifications(generateNotifications());
  }, []);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const unread = notifications.filter((n) => !n.read).length;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const markRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => {
          setOpen(!open);
          if (!open) markAllRead();
        }}
        className="relative p-2 text-gray-400 hover:text-white transition-colors"
        aria-label="Notifications"
      >
        <span className="text-xl">🔔</span>
        {unread > 0 && (
          <span className="absolute top-1 right-1 bg-purple-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold">
            {unread > 9 ? "9+" : unread}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-12 w-80 bg-gray-900 border border-white/10 rounded-2xl shadow-2xl z-50 overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
            <h3 className="text-white font-semibold text-sm">Notifications</h3>
            <button
              onClick={markAllRead}
              className="text-xs text-purple-400 hover:text-purple-300 transition-colors"
            >
              Mark all read
            </button>
          </div>

          {/* List */}
          <div className="max-h-80 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="px-4 py-6 text-center text-gray-500 text-sm">
                No notifications yet
              </div>
            ) : (
              notifications.map((n) => (
                <Link
                  key={n.id}
                  href={`/watch/${n.contentId}`}
                  onClick={() => {
                    markRead(n.id);
                    setOpen(false);
                  }}
                  className={`flex items-start gap-3 px-4 py-3 hover:bg-white/5 transition-colors border-b border-white/5 last:border-0 ${
                    !n.read ? "bg-purple-500/5" : ""
                  }`}
                >
                  <span className="text-lg shrink-0 mt-0.5">
                    {n.type === "new" ? "🎬" : "🔥"}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-white leading-snug line-clamp-2">
                      {n.message}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">{n.time}</p>
                  </div>
                  {!n.read && (
                    <span className="w-2 h-2 rounded-full bg-purple-500 shrink-0 mt-1.5" />
                  )}
                </Link>
              ))
            )}
          </div>

          {/* Footer */}
          <div className="px-4 py-3 border-t border-white/10 text-center">
            <Link
              href="/browse"
              onClick={() => setOpen(false)}
              className="text-xs text-purple-400 hover:text-purple-300 transition-colors"
            >
              Browse all content →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
