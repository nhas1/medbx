"use client";

import { useEffect, useState } from "react";
import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";
import MedbxAnimatedLogo from "./MedbxAnimatedLogo";

// ─── Preloader Timing (all values in ms) ──────────────────────
// Total visible time ≈ MAX_HOLD_MS + MORPH_DURATION_MS + FADE_DURATION_MS
const MIN_HOLD_MS = 500;       // Minimum time before morph starts
const MAX_HOLD_MS = 600;       // Hard cap waiting for fonts/video before morph starts
const MORPH_DURATION_MS = 380; // Shrink-to-VideoWidget transition duration
const FADE_DURATION_MS = 140;  // Cross-fade into live VideoWidget
const REDUCED_FADE_MS = 200;   // Simple fade when reduced motion is enabled

const MORPH_EASE = [0.77, 0, 0.175, 1] as const;

type Phase = "loading" | "morphing" | "fading" | "done";

interface PreloaderSurfaceProps {
  tuckLogo?: boolean;
  shouldReduceMotion?: boolean | null;
}

export function PreloaderSurface({
  tuckLogo = false,
  shouldReduceMotion = false,
}: PreloaderSurfaceProps) {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden preloader-wave-bg">
      {/* Subtle diagonal wave layers inspired by output.mp4, in MEDBX navy/teal palette */}
      <div className="preloader-wave-layer preloader-wave-1" aria-hidden="true" />
      <div className="preloader-wave-layer preloader-wave-2" aria-hidden="true" />
      <div className="preloader-wave-layer preloader-wave-3" aria-hidden="true" />

      {/* Radial soft cyan vignette glow behind logo */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(89, 216, 229, 0.18) 0%, rgba(0, 105, 113, 0.08) 38%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* Centered animated brand mark */}
      <div
        className="relative z-10 flex flex-col items-center gap-7 px-6"
        style={{
          opacity: tuckLogo ? 0 : 1,
          transform: tuckLogo && !shouldReduceMotion ? "scale(0.88)" : "scale(1)",
          transition: `opacity ${shouldReduceMotion ? 180 : 260}ms cubic-bezier(0.23, 1, 0.32, 1), transform ${shouldReduceMotion ? 180 : 260}ms cubic-bezier(0.23, 1, 0.32, 1)`,
        }}
      >
        <MedbxAnimatedLogo className="w-[260px] sm:w-[320px] md:w-[380px] h-auto drop-shadow-[0_12px_36px_rgba(0,16,38,0.45)]" />

        {/* Slim GPU progress bar */}
        <div className="w-40 sm:w-48 h-[2px] rounded-full bg-white/15 overflow-hidden">
          <div className="h-full w-full origin-left bg-gradient-to-r from-[#006971] via-[#59d8e5] to-[#87f3ff] preloader-progress-bar" />
        </div>
      </div>
    </div>
  );
}

function getTargetClipPath(): string {
  const target = document.querySelector<HTMLElement>(
    '[data-preloader-target="video-widget"]'
  );

  if (target) {
    const rect = target.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      const top = Math.max(0, Math.round(rect.top));
      const right = Math.max(0, Math.round(window.innerWidth - rect.right));
      const bottom = Math.max(0, Math.round(window.innerHeight - rect.bottom));
      const left = Math.max(0, Math.round(rect.left));
      return `inset(${top}px ${right}px ${bottom}px ${left}px round 8px)`;
    }
  }

  // Fallback for routes without VideoWidget: bottom-right 176x240 portrait card
  const fallbackW = Math.min(176, window.innerWidth - 32);
  const fallbackH = Math.min(240, window.innerHeight - 32);
  const right = 16;
  const bottom = 16;
  const top = Math.max(0, window.innerHeight - fallbackH - bottom);
  const left = Math.max(0, window.innerWidth - fallbackW - right);
  return `inset(${top}px ${right}px ${bottom}px ${left}px round 8px)`;
}

export default function PreloaderOverlay() {
  const [phase, setPhase] = useState<Phase>("loading");
  const [targetClip, setTargetClip] = useState<string>(
    "inset(0px 0px 0px 0px round 0px)"
  );
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const startTime = performance.now();
    let startedExit = false;
    let minTimer: number | undefined;
    let maxTimer: number | undefined;
    let fadeTimer: number | undefined;
    let doneTimer: number | undefined;
    let videoEl: HTMLVideoElement | null = null;
    let handleVideoReady: (() => void) | undefined;

    const beginExit = () => {
      if (startedExit) return;
      startedExit = true;

      // Unlock scrolling immediately as the page is revealed
      document.body.style.overflow = previousOverflow;

      if (shouldReduceMotion) {
        setPhase("fading");
        doneTimer = window.setTimeout(() => setPhase("done"), REDUCED_FADE_MS);
        return;
      }

      setTargetClip(getTargetClipPath());
      setPhase("morphing");

      fadeTimer = window.setTimeout(() => {
        setPhase("fading");
        doneTimer = window.setTimeout(() => setPhase("done"), FADE_DURATION_MS);
      }, MORPH_DURATION_MS);
    };

    const scheduleFinish = () => {
      if (startedExit) return;
      const elapsed = performance.now() - startTime;
      const remaining = Math.max(0, MIN_HOLD_MS - elapsed);
      minTimer = window.setTimeout(beginExit, remaining);
    };

    const fontsReady =
      typeof document.fonts?.ready?.then === "function"
        ? document.fonts.ready.catch(() => undefined)
        : Promise.resolve();

    const videoReady = new Promise<void>((resolve) => {
      videoEl = document.querySelector("video");
      if (!videoEl || videoEl.readyState >= 3) {
        resolve();
        return;
      }
      handleVideoReady = () => resolve();
      videoEl.addEventListener("canplay", handleVideoReady, { once: true });
      videoEl.addEventListener("error", handleVideoReady, { once: true });
    });

    Promise.all([fontsReady, videoReady]).then(scheduleFinish);

    // Hard cap so slow video buffering never delays the exit
    maxTimer = window.setTimeout(beginExit, MAX_HOLD_MS);

    return () => {
      if (minTimer !== undefined) window.clearTimeout(minTimer);
      if (maxTimer !== undefined) window.clearTimeout(maxTimer);
      if (fadeTimer !== undefined) window.clearTimeout(fadeTimer);
      if (doneTimer !== undefined) window.clearTimeout(doneTimer);
      if (videoEl && handleVideoReady) {
        videoEl.removeEventListener("canplay", handleVideoReady);
        videoEl.removeEventListener("error", handleVideoReady);
      }
      document.body.style.overflow = previousOverflow;
    };
  }, [shouldReduceMotion]);

  if (phase === "done") return null;

  const isMorphing = phase === "morphing";
  const isFading = phase === "fading";
  const isExiting = isMorphing || isFading;

  return (
    <LazyMotion features={domAnimation} strict>
      <m.div
        key="medbx-preloader"
        role="status"
        aria-live="polite"
        aria-label="Loading MEDBX Forum"
        className={[
          "fixed inset-0 z-[100] will-change-[clip-path,opacity]",
          isExiting ? "pointer-events-none" : "",
        ].join(" ")}
        initial={{
          clipPath: "inset(0px 0px 0px 0px round 0px)",
          opacity: 1,
        }}
        animate={{
          clipPath: shouldReduceMotion
            ? "inset(0px 0px 0px 0px round 0px)"
            : isExiting
              ? targetClip
              : "inset(0px 0px 0px 0px round 0px)",
          opacity: isFading ? 0 : 1,
        }}
        transition={{
          clipPath: {
            duration: MORPH_DURATION_MS / 1000,
            ease: MORPH_EASE,
          },
          opacity: {
            duration: (shouldReduceMotion ? REDUCED_FADE_MS : FADE_DURATION_MS) / 1000,
            ease: "easeOut",
          },
        }}
      >
        <PreloaderSurface
          tuckLogo={isExiting}
          shouldReduceMotion={shouldReduceMotion}
        />
      </m.div>
    </LazyMotion>
  );
}
