"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";

const FULL_WORD = "buildex";

export function SplashLoader() {
  const pathname = usePathname();
  const prevPathRef = useRef(pathname);
  const [typedCount, setTypedCount] = useState(0);
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"visible" | "exiting" | "hidden">("visible");
  const [localeTrigger, setLocaleTrigger] = useState(0);
  const prevLocaleTriggerRef = useRef(0);

  useEffect(() => {
    const handleLocaleChange = () => {
      setLocaleTrigger((prev) => prev + 1);
    };
    window.addEventListener("buildx-locale-change", handleLocaleChange);
    return () => window.removeEventListener("buildx-locale-change", handleLocaleChange);
  }, []);

  useEffect(() => {
    const isRouteChange = prevPathRef.current !== pathname;
    const isLocaleChange = prevLocaleTriggerRef.current !== localeTrigger;
    prevPathRef.current = pathname;
    prevLocaleTriggerRef.current = localeTrigger;

    const isTransition = isRouteChange || isLocaleChange;
    const totalDuration = isTransition ? 850 : 1850;
    const stepMs = isTransition ? 75 : 160;
    const exitAt = isTransition ? 950 : 2000;
    const hideAt = isTransition ? 1400 : 2550;

    let typeInterval: ReturnType<typeof setInterval> | null = null;
    let rafId = 0;

    const startTimer = setTimeout(() => {
      setTypedCount(0);
      setProgress(0);
      setPhase("visible");

      typeInterval = setInterval(() => {
        setTypedCount((prev) => {
          if (prev >= FULL_WORD.length) {
            if (typeInterval) clearInterval(typeInterval);
            return prev;
          }
          return prev + 1;
        });
      }, stepMs);

      const startTime = performance.now();
      const tick = (now: number) => {
        const elapsed = now - startTime;
        const pct = Math.min(100, Math.round((elapsed / totalDuration) * 100));
        setProgress(pct);
        if (pct < 100) {
          rafId = requestAnimationFrame(tick);
        }
      };
      rafId = requestAnimationFrame(tick);
    }, 0);

    const exitTimer = setTimeout(() => setPhase("exiting"), exitAt);
    const hideTimer = setTimeout(() => setPhase("hidden"), hideAt);

    return () => {
      clearTimeout(startTimer);
      if (typeInterval) clearInterval(typeInterval);
      cancelAnimationFrame(rafId);
      clearTimeout(exitTimer);
      clearTimeout(hideTimer);
    };
  }, [pathname, localeTrigger]);

  if (phase === "hidden") return null;

  const visibleChars = FULL_WORD.slice(0, typedCount).split("");

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#002422] text-white transition-all duration-500 ease-out ${
        phase === "exiting"
          ? "opacity-0 -translate-y-4 pointer-events-none"
          : "opacity-100 translate-y-0"
      }`}
    >
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundSize: "40px 40px",
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center">
        <div className="bg-[#F7F4ED] p-3 mb-6 shadow-2xl rounded-md border border-white/25 transition-transform duration-500 scale-100">
          <Image
            src="/images/buildx-logo.png"
            alt="buildex"
            width={72}
            height={72}
            className="w-16 h-16 object-contain"
            priority
          />
        </div>

        {/* Typewriter Letter-by-letter Wordmark */}
        <div
          dir="ltr"
          className="font-latin text-5xl sm:text-6xl font-black tracking-tight flex items-center min-h-[64px]"
        >
          {visibleChars.map((char, index) => (
            <span
              key={index}
              className={`inline-block transition-all duration-200 ${
                index >= 5 ? "text-[#FF4B1F]" : "text-white"
              }`}
            >
              {char}
            </span>
          ))}
          <span className="inline-block w-[3px] h-11 bg-[#FF4B1F] ms-1.5 animate-cursor-blink" />
        </div>

        <p className="font-latin text-[10px] sm:text-xs tracking-[0.3em] text-[#9ED0CB] uppercase mt-3">
          ENGINEERING • CONSTRUCTION • DEVELOPMENT
        </p>

        <div className="w-56 mt-7 space-y-2" dir="ltr">
          <div className="w-full h-1.5 bg-white/15 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#FF4B1F] rounded-full transition-all duration-75 ease-out shadow-[0_0_12px_rgba(255,75,31,0.75)]"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex items-center justify-between font-latin text-[10px] text-[#9ED0CB] tracking-widest">
            <span>LOADING</span>
            <span>{progress}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
