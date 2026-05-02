"use client";

import { useRef, useState } from "react";
import type { Device } from "@/types/project";

interface Props {
  device: Device;
  thumbnailUrl: string;
  videoUrl: string;
  title: string;
}

export default function DeviceFrame({ device, thumbnailUrl, videoUrl, title }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  function togglePlay() {
    const video = videoRef.current;
    if (!video) return;
    if (playing) {
      video.pause();
      setPlaying(false);
    } else {
      video.play().then(() => setPlaying(true)).catch(() => {});
    }
  }

  const playPauseOverlay = (size: "md" | "sm") => (
    <div
      className={`absolute inset-0 flex items-center justify-center transition-opacity duration-200 ${
        playing ? "opacity-0 group-hover:opacity-100" : "opacity-100"
      }`}
    >
      <div className={`rounded-full bg-black/50 backdrop-blur-sm ${size === "md" ? "p-4" : "p-3"}`}>
        {playing ? (
          <svg className={`text-white ${size === "md" ? "h-6 w-6" : "h-5 w-5"}`} fill="currentColor" viewBox="0 0 24 24">
            <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
          </svg>
        ) : (
          <svg className={`text-white ${size === "md" ? "h-6 w-6" : "h-5 w-5"}`} fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        )}
      </div>
    </div>
  );

  if (device === "desktop") {
    return (
      <div className="w-full max-w-4xl mx-auto">
        {/* Browser chrome — tema claro */}
        <div className="rounded-t-xl bg-neutral-100 border border-neutral-200 border-b-0 px-4 py-3 flex items-center gap-2.5">
          <div className="flex gap-1.5">
            <span className="h-3 w-3 rounded-full bg-red-400" />
            <span className="h-3 w-3 rounded-full bg-yellow-400" />
            <span className="h-3 w-3 rounded-full bg-green-400" />
          </div>
          <div className="flex-1 mx-4">
            <div className="rounded-md bg-white border border-neutral-200 px-3 py-1 text-[11px] text-neutral-400 font-mono truncate shadow-sm">
              uivault.design/{title.toLowerCase().replace(/\s+/g, "-")}
            </div>
          </div>
        </div>

        {/* Screen */}
        <div
          className="relative aspect-video border border-neutral-200 rounded-b-xl overflow-hidden cursor-pointer group shadow-lg"
          onClick={togglePlay}
        >
          <img
            src={thumbnailUrl}
            alt={title}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
              playing ? "opacity-0" : "opacity-100"
            }`}
          />
          <video
            ref={videoRef}
            src={videoUrl}
            muted
            loop
            playsInline
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
              playing ? "opacity-100" : "opacity-0"
            }`}
          />
          {playPauseOverlay("md")}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-xs">
      {/* Phone shell — tema claro */}
      <div className="relative rounded-[2.8rem] border-[6px] border-neutral-300 bg-neutral-200 shadow-2xl shadow-neutral-400/40">
        <div className="absolute left-1/2 top-3 h-5 w-24 -translate-x-1/2 rounded-full bg-neutral-300" />
        <div className="absolute -right-[10px] top-24 h-14 w-1.5 rounded-r-full bg-neutral-300" />
        <div className="absolute -left-[10px] top-20 h-10 w-1.5 rounded-l-full bg-neutral-300" />
        <div className="absolute -left-[10px] top-32 h-10 w-1.5 rounded-l-full bg-neutral-300" />

        <div
          className="relative aspect-[9/19.5] overflow-hidden rounded-[2.3rem] cursor-pointer group"
          onClick={togglePlay}
        >
          <img
            src={thumbnailUrl}
            alt={title}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
              playing ? "opacity-0" : "opacity-100"
            }`}
          />
          <video
            ref={videoRef}
            src={videoUrl}
            muted
            loop
            playsInline
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
              playing ? "opacity-100" : "opacity-0"
            }`}
          />
          {playPauseOverlay("sm")}
        </div>

        <div className="flex justify-center py-2.5">
          <div className="h-1 w-20 rounded-full bg-neutral-400" />
        </div>
      </div>
    </div>
  );
}
