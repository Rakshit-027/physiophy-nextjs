"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { Play, Pause, Volume2, VolumeX, Sparkles } from "lucide-react";

interface VideoItem {
  id: number;
  patientName: string;
  condition: string;
  accentColor: string;
  src: string;
  poster: string;
}

function VideoStoryCard({
  patientName,
  condition,
  accentColor,
  src,
  poster,
}: VideoItem) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [showPoster, setShowPoster] = useState(true);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setIsPlaying(true);
      setShowPoster(false);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const updateProgress = () => {
      if (video.duration) {
        setProgress((video.currentTime / video.duration) * 100);
      }
    };
    video.addEventListener("timeupdate", updateProgress);
    return () => video.removeEventListener("timeupdate", updateProgress);
  }, []);

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video || !video.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
    video.currentTime = ratio * video.duration;
  };

  return (
    <div className="group w-full max-w-[290px] rounded-3xl bg-white/90 backdrop-blur-md p-2.5 border border-[#dcdaff]/80 shadow-[0_18px_45px_-14px_rgba(108,104,221,0.22)] hover:shadow-[0_24px_55px_-12px_rgba(108,104,221,0.34)] hover:-translate-y-1.5 transition-all duration-300">
      {/* 9:16 Video Frame */}
      <div
        className="relative w-full aspect-[9/16] rounded-2xl overflow-hidden bg-slate-950 cursor-pointer"
        onClick={togglePlay}
      >
        {showPoster && (
          <Image
            src={poster}
            alt={`${patientName} - ${condition} recovery story`}
            fill
            sizes="290px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            priority
          />
        )}

        <video
          ref={videoRef}
          src={src}
          poster={poster}
          loop
          muted={isMuted}
          playsInline
          preload="none"
          className={`w-full h-full object-cover ${showPoster ? "hidden" : "block"}`}
          suppressHydrationWarning
        />

        {/* Gradient vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent pointer-events-none" />

        {/* Top Condition Tag */}
        <span
          className="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-white/92 backdrop-blur-xs shadow-xs"
          style={{ color: accentColor }}
        >
          {condition}
        </span>

        {/* Active Video Controls */}
        {!showPoster && (
          <div
            className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/85 to-transparent space-y-2"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause video" : "Play video"}
                className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
              </button>

              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? "Unmute video" : "Mute video"}
                className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
            </div>

            <div
              onClick={handleProgressClick}
              className="w-full h-1.5 rounded-full bg-white/25 overflow-hidden cursor-pointer"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#6c68dd] to-[#22c55e] transition-all duration-100"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Patient Caption Footer */}
      <div className="px-2 pt-3 pb-1.5 flex items-center justify-between gap-2">
        <div className="text-left min-w-0">
          <h3 className="text-sm font-extrabold text-gray-900 truncate">
            {patientName}&apos;s Recovery
          </h3>
          <p className="text-[11px] font-semibold text-gray-500 truncate">
            {condition}
          </p>
        </div>
        <span className="w-2 h-2 rounded-full bg-[#22c55e] shrink-0" />
      </div>
    </div>
  );
}

export default function PatientVideos() {
  const videos: VideoItem[] = [
    {
      id: 1,
      patientName: "Siddharth",
      condition: "Spinal Cord Injury",
      accentColor: "#6c68dd",
      src: "https://zlmsmdibvnnhxthvdhhf.supabase.co/storage/v1/object/public/media/reels/Patientsix.mp4",
      poster:
        "https://zlmsmdibvnnhxthvdhhf.supabase.co/storage/v1/object/public/ScrollSlider/thumb/Siddharth%20(Spinal%20Cord%20Injury).jpg",
    },
    {
      id: 2,
      patientName: "Rakshit",
      condition: "GBS Recovery",
      accentColor: "#0284c7",
      src: "https://zlmsmdibvnnhxthvdhhf.supabase.co/storage/v1/object/public/media/reels/VID-20250207-WA0001.mp4",
      poster:
        "https://zlmsmdibvnnhxthvdhhf.supabase.co/storage/v1/object/public/ScrollSlider/thumb/Rakshit%20(GBS).jpg",
    },
    {
      id: 3,
      patientName: "Bhavika",
      condition: "Developmental Delay",
      accentColor: "#d97706",
      src: "https://zlmsmdibvnnhxthvdhhf.supabase.co/storage/v1/object/public/media/reels/Patientseven.mp4",
      poster:
        "https://zlmsmdibvnnhxthvdhhf.supabase.co/storage/v1/object/public/ScrollSlider/thumb/Bhavika%20(Developmental%20Delay).jpg",
    },
  ];

  return (
    <section
      className="w-full pt-4 sm:pt-6 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8"
      aria-label="Patient Success Stories"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-xs border border-[#dcdaff] shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#6c68dd]" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#6c68dd]">
              Patient Video Stories · Real Milestones
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 tracking-tight leading-tight">
            Success{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6c68dd] to-[#22c55e]">
              Stories
            </span>
          </h2>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            Watch real recovery journeys from spinal cord injury and GBS to
            pediatric developmental milestones at PhysioPhy.
          </p>
        </div>

        {/* 3-Column Centered Video Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 justify-items-center">
          {videos.map((video) => (
            <VideoStoryCard key={video.id} {...video} />
          ))}
        </div>
      </div>
    </section>
  );
}
