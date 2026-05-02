"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { CATEGORIES, type Project } from "@/types/project";

export default function FeedCard({ project }: { project: Project }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  function handleMouseEnter() {
    const video = videoRef.current;
    if (!video) return;
    if (!video.src) { video.src = project.video_url; video.load(); }
    video.play().then(() => setPlaying(true)).catch(() => {});
  }

  function handleMouseLeave() {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    video.currentTime = 0;
    setPlaying(false);
  }

  const categoryLabel = CATEGORIES.find((c) => c.value === project.category)?.label ?? project.category;

  return (
    <article className="border-b border-neutral-100 pb-10 pt-2">
      {/* Meta row */}
      <div className="mb-3 flex items-center gap-2">
        <span className="rounded-full bg-[#ea4c89]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#ea4c89]">
          {categoryLabel}
        </span>
        <span className="text-[11px] text-neutral-300">·</span>
        <span className="rounded-full border border-neutral-200 px-2.5 py-0.5 text-[11px] text-neutral-400 capitalize">
          {project.device}
        </span>
      </div>

      {/* Media */}
      <Link href={`/p/${project.slug}`} className="group block">
        <div
          className={`relative overflow-hidden rounded-2xl bg-neutral-100 ${
            project.device === "desktop" ? "aspect-video" : "mx-auto aspect-[9/16] max-w-sm"
          }`}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <img
            src={project.thumbnail_url}
            alt={project.title}
            loading="lazy"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${playing ? "opacity-0" : "opacity-100"}`}
          />
          <video
            ref={videoRef}
            muted loop playsInline
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${playing ? "opacity-100" : "opacity-0"}`}
          />
          <div className="absolute inset-0 flex items-end justify-start p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            {playing ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-neutral-800">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ea4c89] opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#ea4c89]" />
                </span>
                Preview
              </span>
            ) : (
              <span className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-neutral-800">▶ Play</span>
            )}
          </div>
        </div>

        {/* Title + tags */}
        <div className="mt-4">
          <h2 className="text-base font-semibold text-neutral-900 group-hover:text-[#ea4c89] transition-colors">
            {project.title}
          </h2>
          {project.description && (
            <p className="mt-1 text-sm text-neutral-400 line-clamp-2">{project.description}</p>
          )}
          {project.tags.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-2">
              {project.tags.map((t) => (
                <span key={t} className="text-xs text-neutral-400">#{t}</span>
              ))}
            </div>
          )}
        </div>
      </Link>
    </article>
  );
}
