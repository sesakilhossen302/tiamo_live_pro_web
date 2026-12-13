"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

function RoomDeepLinkInner() {
  const searchParams = useSearchParams();
  const roomId = searchParams.get("roomId") ?? searchParams.get("id") ?? "";
  const rawType = searchParams.get("type") ?? "live";
  const roomType = rawType === "audio" ? "audio" : "live";

  const [isAndroid, setIsAndroid] = useState(false);

  const schemeUrl = `tiamolive://room/${encodeURIComponent(roomId)}?type=${roomType}`;
  const androidIntentUrl = `intent://room/${encodeURIComponent(roomId)}?type=${roomType}#Intent;scheme=tiamolive;package=com.tiamolivepro.app;S.browser_fallback_url=${encodeURIComponent("https://tiamo-live-pro-web.vercel.app/download")};end`;

  useEffect(() => {
    if (!roomId) return;
    const android = /android/i.test(navigator.userAgent);
    setIsAndroid(android);
    window.location.href = android ? androidIntentUrl : schemeUrl;
  }, [roomId, androidIntentUrl, schemeUrl]);

  return (
    <main className="min-h-[80vh] flex items-center justify-center px-6 py-24">
      <div className="max-w-md w-full rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 text-center shadow-2xl">
        <div className="mx-auto mb-5 w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center shadow-lg">
          <svg
            className="w-8 h-8 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
            />
          </svg>
        </div>

        <h1 className="text-2xl font-bold text-white mb-2">
          Join Tiamo Live Pro
        </h1>
        <p className="text-sm text-white/70 mb-6">
          Opening {roomType === "audio" ? "Audio Room" : "Video Live"} in the app...
        </p>

        <div className="flex flex-col gap-3">
          <a
            href={isAndroid ? androidIntentUrl : schemeUrl}
            className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold text-sm shadow-lg hover:opacity-95 transition"
          >
            Open in Tiamo Live Pro
          </a>

          <Link
            href="/download"
            className="w-full py-3 px-5 rounded-xl border border-white/15 bg-white/5 text-white/90 font-medium text-sm hover:bg-white/10 transition"
          >
            Download App
          </Link>
        </div>
      </div>
    </main>
  );
}

export default function RoomDeepLinkPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[80vh] flex items-center justify-center text-white/70">
          Opening Tiamo Live Pro...
        </div>
      }
    >
      <RoomDeepLinkInner />
    </Suspense>
  );
}
