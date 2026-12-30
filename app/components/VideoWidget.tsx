"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { LuPlay, LuVolume2, LuVolumeX, LuX } from "react-icons/lu";
import { useLanguage } from "../context/LanguageContext";

export default function VideoWidget() {
  const { locale } = useLanguage();
  const [isExpanded, setIsExpanded] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isVisible, setIsVisible] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const isArabic = locale === "ar";

  const labels = isArabic
    ? {
        title: "اكتشف ميدبكس",
        expand: "تشغيل الفيديو بالصوت",
        watch: "شاهد الفيديو",
        play: "تشغيل الفيديو",
        pause: "إيقاف الفيديو مؤقتًا",
        mute: "كتم الصوت",
        unmute: "تشغيل الصوت",
        close: "إغلاق الفيديو",
        program: "استكشف البرنامج",
        stand: "الاسئلة الشائعة ",
        tickets: "استكشف خيارات الحضور",
      }
    : {
        title: "Discover MedBX",
        expand: "Expand video and turn sound on",
        watch: "Watch the video",
        play: "Play video",
        pause: "Pause video",
        mute: "Mute video",
        unmute: "Turn sound on",
        close: "Close video",
        program: "Explore the program",
        stand: "Frequently asked questions",
        tickets: "Explore attendance options",
      };

  const expandVideo = () => {
    setIsExpanded(true);
    setIsMuted(false);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.muted = false;
      if (videoRef.current.paused) {
        void videoRef.current.play();
      }
    }
    setIsPlaying(true);
  };

  const collapseVideo = () => {
    setIsExpanded(false);
    setIsMuted(true);
    setIsPlaying(true);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.muted = true;
      if (videoRef.current.paused) {
        void videoRef.current.play();
      }
    }
  };

  const handleVideoTimeUpdate = () => {
    const video = videoRef.current;
    if (!isExpanded && video && video.currentTime >= 2) {
      video.currentTime = 0;
    }
  };

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      void video.play();
    } else {
      video.pause();
    }
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
  };

  if (!isVisible) return null;

  return (
    <aside
      className="fixed bottom-4 right-4 z-40  min-[1024px]:max-[1668px]:bottom-3 min-[1024px]:max-[1668px]:right-[50%]"
      dir={isArabic ? "rtl" : "ltr"}
      aria-label={labels.title}
    >
      <div
        data-preloader-target="video-widget"
        className={[
          "relative overflow-hidden rounded-[8px] border border-primary bg-[#061a11]",
          "shadow-[0_0px_14px_#006971]",
          isExpanded
            ? "flex h-140 max-h-[calc(100dvh-120px)] w-[min(400px,calc(100vw-32px))] flex-col shadow-[0_16px_44px_rgba(4,28,16,0.5)]"
            : "h-60 w-44 bg-[#09291b] min-[1024px]:max-[1668px]:h-62 min-[1024px]:max-[1668px]:w-42",
        ].join(" ")}
      >
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          src="/med_video.mp4"
          autoPlay
          muted={isMuted}
          playsInline
          preload="metadata"
          onTimeUpdate={handleVideoTimeUpdate}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          aria-hidden={!isExpanded}
        />
        {/* <div
          className={[
            "absolute inset-0",
            isExpanded
              ? "bg-linear-to-b from-[#061a11]/75 via-transparent to-[#061a11]"
              : "bg-linear-to-b from-[#061a11]/65 via-transparent to-[#061a11]/85",
          ].join(" ")}
        /> */}

        {!isExpanded ? (
          <>
            <p className="absolute left-3 right-10 top-3 z-10 text-start text-sm font-bold text-white">
              {labels.title}
            </p>
            <button
              type="button"
              onClick={() => setIsVisible(false)}
              aria-label={labels.close}
              className="absolute right-2 top-2 z-20 flex h-7 w-7 items-center justify-center rounded-full bg-black/45 text-white transition-colors hover:bg-black/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-300"
            >
              <LuX aria-hidden="true" size={16} />
            </button>
            <button
              type="button"
              onClick={expandVideo}
              aria-label={labels.expand}
              className="absolute inset-0 z-10 flex items-end justify-center p-3 text-white focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-lime-300"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-black/55 px-3 py-2 text-xs font-semibold backdrop-blur-sm">
                <LuPlay aria-hidden="true" size={14} fill="currentColor" />
                {labels.watch}
              </span>
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={togglePlayback}
              aria-label={isPlaying ? labels.pause : labels.play}
              className="absolute inset-0 z-1 flex items-center justify-center text-white focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-white"
            >
              {!isPlaying && (
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-black/55 backdrop-blur-sm">
                  <LuPlay aria-hidden="true" size={24} fill="currentColor" />
                </span>
              )}
            </button>
            <div className="relative z-10 flex items-center justify-between gap-3 px-3 pt-3">
              <p className="min-w-0 flex-1 truncate text-start text-sm font-bold text-white">
                {labels.title}
              </p>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? labels.unmute : labels.mute}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-black/55 text-white transition-colors hover:bg-black/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-300"
                >
                  {isMuted ? (
                    <LuVolumeX aria-hidden="true" size={18} />
                  ) : (
                    <LuVolume2 aria-hidden="true" size={18} />
                  )}
                </button>
                <button
                  type="button"
                  onClick={collapseVideo}
                  aria-label={labels.close}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-black/55 text-white transition-colors hover:bg-black/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-300"
                >
                  <LuX aria-hidden="true" size={18} />
                </button>
              </div>
            </div>

            <nav
              className="relative z-10 mt-auto flex flex-col gap-2 bg-linear-to-t from-[#061a11] via-[#061a11]/95 to-transparent p-3 pt-10"
              aria-label={isArabic ? "روابط ميدبكس" : "MedBX links"}
            >
              {[
                { href: "#sectors", label: labels.program },
                { href: "/value#value-visitors", label: labels.tickets },
                { href: "#faq", label: labels.stand },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex min-h-10 items-center justify-center rounded-md bg-lime-300 px-3 py-2 text-center text-xs font-bold leading-tight text-[#0b1706] transition-colors hover:bg-lime-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </>
        )}
      </div>
    </aside>
  );
}
