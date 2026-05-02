"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { Project } from "@/types/project";

interface Props {
  project: Project;
}

export default function ProjectCard({ project }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  function handleMouseEnter() {
    const video = videoRef.current;
    if (!video) return;
    if (!video.src) {
      video.src = project.video_url;
      video.load();
    }
    video.play().then(() => setPlaying(true)).catch(() => {});
  }

  function handleMouseLeave() {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    video.currentTime = 0;
    setPlaying(false);
  }

  return (
    <Link href={`/p/${project.slug}`} className="group block">
      {/* Thumbnail */}
      <div
        className={`relative overflow-hidden rounded-2xl bg-neutral-100 ${
          project.device === "desktop" ? "aspect-[4/3]" : "aspect-[9/16]"
        }`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <img
          src={project.thumbnail_url}
          alt={project.title}
          loading="lazy"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
            playing ? "opacity-0" : "opacity-100"
          }`}
        />

        <video
          ref={videoRef}
          muted
          loop
          playsInline
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
            playing ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Hover overlay */}
        <div className="absolute inset-0 flex flex-col justify-between p-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100 bg-black/40">
          <div className="flex justify-end">
            <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-neutral-700">
              {project.device}
            </span>
          </div>
          <div>
            {playing ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-neutral-800">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ea4c89] opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#ea4c89]" />
                </span>
                Preview
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-neutral-800">
                ▶ Play
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Info — estilo Dribbble */}
      <div className="mt-3 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-neutral-800 transition-colors group-hover:text-neutral-900">
            {project.title}
          </p>
          <div className="mt-0.5 flex flex-wrap gap-1.5">
            {project.tags.slice(0, 2).map((tag) => (
              <span key={tag} className="text-[11px] text-neutral-400">
                #{tag}
              </span>
            ))}
          </div>
        </div>

        <button
          onClick={(e) => e.preventDefault()}
          className="mt-0.5 flex shrink-0 items-center gap-1 text-[11px] text-neutral-400 hover:text-[#ea4c89] transition-colors"
        >
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
          </svg>
          <span>0</span>
        </button>
      </div>
    </Link>
  );
}
