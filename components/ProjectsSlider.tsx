"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Maximize2,
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { ProjectData } from "@/data/projects";
import { useLanguage } from "./LanguageProvider";

interface ProjectsSliderProps {
  projects: ProjectData[];
}

export function ProjectsSlider({ projects }: ProjectsSliderProps) {
  const { locale, isRtl } = useLanguage();
  const isAr = locale === "ar";
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [itemsPerView, setItemsPerView] = useState(3);

  useEffect(() => {
    const updateItems = () => {
      if (window.innerWidth < 768) {
        setItemsPerView(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2);
      } else {
        setItemsPerView(3);
      }
    };
    updateItems();
    window.addEventListener("resize", updateItems);
    return () => window.removeEventListener("resize", updateItems);
  }, []);

  const maxIndex = Math.max(0, projects.length - itemsPerView);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  useEffect(() => {
    if (isPaused || maxIndex === 0) return;
    const timer = setInterval(nextSlide, 4200);
    return () => clearInterval(timer);
  }, [isPaused, maxIndex, nextSlide]);

  const safeIndex = Math.min(currentIndex, maxIndex);
  const translatePercent = (safeIndex * 100) / itemsPerView;
  const translateSign = isRtl ? "" : "-";

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Viewport */}
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-700 ease-out"
          style={{
            transform: `translateX(${translateSign}${translatePercent}%)`,
          }}
        >
          {projects.map((project) => (
            <div
              key={project.slug}
              className="shrink-0 px-3"
              style={{ width: `${100 / itemsPerView}%` }}
            >
              <article className="group relative overflow-hidden bg-[#003B38] flex flex-col justify-end h-[480px] border border-[#777C77]/25 transition-all duration-500">
                <Image
                  src={project.heroImage}
                  alt={isAr ? project.title : project.titleEn}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="relative z-10 p-7 flex flex-col justify-between h-full">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-bold bg-[#092F2D]/90 text-white backdrop-blur-md border border-white/15">
                      <span className="w-2 h-2 bg-[#FF4B1F] inline-block" />
                      {isAr ? project.category : project.categoryEn}
                    </span>
                    <span
                      className={`px-3 py-1.5 text-xs font-semibold backdrop-blur-md border border-white/10 ${
                        project.statusType === "progress"
                          ? "bg-[#FF4B1F]/90 text-white"
                          : "bg-white/15 text-white"
                      }`}
                    >
                      {isAr ? project.statusBadge : project.statusBadgeEn}
                    </span>
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5 text-xs text-white/80 mb-2">
                      <MapPin className="w-4 h-4 text-[#FF4B1F] shrink-0" />
                      <span>{isAr ? project.location : project.locationEn}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4 leading-snug group-hover:text-[#F7F4ED] transition-colors">
                      {isAr ? project.title : project.titleEn}
                    </h3>
                    <div className="flex items-center justify-between pt-4 border-t border-white/20 text-xs text-white/90">
                      <div className="flex items-center gap-2">
                        <Maximize2 className="w-4 h-4 text-[#FF4B1F] shrink-0" />
                        <span className="font-medium">
                          {project.slug === "elite-villas"
                            ? isAr
                              ? project.areaSubtitle
                              : project.areaSubtitleEn
                            : isAr
                            ? `المساحة: ${project.area} م²`
                            : `Area: ${project.area} m²`}
                        </span>
                      </div>
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF4B1F] hover:text-white transition-colors group/link"
                      >
                        <span>{isAr ? "عرض التفاصيل" : "View Details"}</span>
                        <ArrowIcon className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>

      {/* Controls: Dots & Prev/Next */}
      <div className="mt-8 flex items-center justify-between px-3">
        <div className="flex items-center gap-2">
          {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                safeIndex === idx
                  ? "w-8 bg-[#FF4B1F]"
                  : "w-2.5 bg-[#003B38]/25 hover:bg-[#003B38]/50"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prevSlide}
            aria-label={isAr ? "المشروع السابق" : "Previous Project"}
            className="w-10 h-10 rounded-md border border-[#003B38]/25 bg-white text-[#003B38] hover:bg-[#003B38] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            {isRtl ? (
              <ChevronRight className="w-5 h-5" />
            ) : (
              <ChevronLeft className="w-5 h-5" />
            )}
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label={isAr ? "المشروع التالي" : "Next Project"}
            className="w-10 h-10 rounded-md border border-[#003B38]/25 bg-white text-[#003B38] hover:bg-[#003B38] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            {isRtl ? (
              <ChevronLeft className="w-5 h-5" />
            ) : (
              <ChevronRight className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
