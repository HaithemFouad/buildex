"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Calendar,
  FileText,
  Share2,
  Ruler,
  MapPin,
  Wrench,
  CalendarCheck,
  Leaf,
  Volume2,
  Sun,
  BadgeCheck,
  Compass,
  Layers,
  Grid,
  Cpu,
  Armchair,
  ArrowLeft,
  ArrowRight,
  Maximize2,
  CheckCircle2,
  RefreshCw,
  Clock,
  Handshake,
  X,
  Check,
} from "lucide-react";
import { ProjectData, PROJECTS } from "@/data/projects";
import { useConsultationModals } from "@/components/ConsultationProvider";
import { useLanguage } from "@/components/LanguageProvider";
import { BuildxWordmark } from "@/components/BuildxLogo";
import { Reveal } from "@/components/Reveal";

interface ProjectDetailsClientProps {
  project: ProjectData;
}

export function ProjectDetailsClient({ project }: ProjectDetailsClientProps) {
  const { locale, isRtl } = useLanguage();
  const isAr = locale === "ar";
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const { openConsultation, openBrochure } = useConsultationModals();
  const [galleryFilter, setGalleryFilter] = useState<
    "all" | "facades" | "entrances" | "urban"
  >("all");
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    title: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const relatedProjects = PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 2);

  const filteredGallery =
    galleryFilter === "all"
      ? project.gallery
      : project.gallery.filter((item) => item.category === galleryFilter);

  const mainGalleryItem = filteredGallery[0] ?? project.gallery[0];
  const companionGalleryItems =
    filteredGallery.length > 1 ? filteredGallery.slice(1, 3) : project.gallery.slice(1, 3);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const renderHighlightIcon = (icon: "eco" | "sound" | "solar") => {
    if (icon === "eco") return <Leaf className="w-6 h-6 text-[#B12600] mb-2" />;
    if (icon === "sound") return <Volume2 className="w-6 h-6 text-[#B12600] mb-2" />;
    return <Sun className="w-6 h-6 text-[#B12600] mb-2" />;
  };

  const renderScopeIcon = (icon: "foundation" | "facade" | "mep" | "interior") => {
    if (icon === "foundation") return <Layers className="w-6 h-6" />;
    if (icon === "facade") return <Grid className="w-6 h-6" />;
    if (icon === "mep") return <Cpu className="w-6 h-6" />;
    return <Armchair className="w-6 h-6" />;
  };

  const projectTitle = isAr ? project.title : project.titleEn;

  return (
    <div className="flex flex-col w-full bg-[#F7F4ED]">
      {/* 1. Top Breadcrumb & Executive Header Bar */}
      <section className="w-full bg-[#F0F5EF] py-12 lg:py-14 border-b border-[#C0C8C7]/30">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs font-semibold text-[#404847]"
            >
              <Link className="hover:text-[#002422] transition-colors" href="/">
                {isAr ? "الرئيسية" : "Home"}
              </Link>
              <span className="text-[#C0C8C7]">/</span>
              <Link className="hover:text-[#002422] transition-colors" href="/#projects">
                {isAr ? "مشاريعنا" : "Projects"}
              </Link>
              <span className="text-[#C0C8C7]">/</span>
              <span className="text-[#404847]">
                {isAr ? project.category : project.categoryEn}
              </span>
              <span className="text-[#C0C8C7]">/</span>
              <span className="text-[#002422] font-bold">{projectTitle}</span>
            </nav>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#E5E9E3] text-[11px] text-[#002422] font-semibold">
                <span className="w-1.5 h-1.5 bg-[#FF4B1F]" />
                {isAr ? project.category : project.categoryEn}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#FFDAD2] text-[#3D0700] text-[11px] font-bold">
                {isAr ? project.statusBadge : project.statusBadgeEn}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-2">
              <p className="font-latin text-[11px] text-[#B12600] tracking-widest uppercase font-bold">
                {isAr ? "مشروع مرجعي" : "REFERENCE PROJECT"} — {project.refCode}
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-[44px] text-[#002422] font-bold tracking-tight leading-snug">
                {projectTitle}
              </h1>
              <p className="text-base sm:text-lg text-[#404847] max-w-3xl leading-relaxed">
                {isAr ? project.shortDescription : project.shortDescriptionEn}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch lg:items-end justify-end gap-2.5">
              <button
                type="button"
                onClick={openConsultation}
                className="inline-flex items-center justify-center gap-2 h-12 px-6 bg-[#FF4B1F] text-white text-sm font-semibold rounded-md border border-[#FF7A59]/50 hover:bg-[#002422] hover:border-[#002422] transition-all duration-300 shadow-md cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>
                  {isAr ? "طلب استشارة للمشروع" : "Request Consultation"}
                </span>
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openBrochure(projectTitle)}
                  aria-label={isAr ? "تحميل الملف الفني" : "Download Brochure"}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 h-12 px-4 bg-white text-[#002422] text-sm font-semibold rounded-md border border-[#003B38]/25 hover:bg-[#E5E9E3] hover:border-[#003B38] transition-colors cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>{isAr ? "تحميل الكتيب" : "Brochure"}</span>
                </button>
                <button
                  type="button"
                  onClick={handleShare}
                  aria-label={isAr ? "مشاركة المشروع" : "Share Project"}
                  className="h-12 w-12 flex items-center justify-center bg-white text-[#002422] rounded-md border border-[#003B38]/25 hover:bg-[#E5E9E3] hover:border-[#003B38] transition-colors cursor-pointer"
                  title={isAr ? "نسخ رابط المشروع" : "Copy project link"}
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-[#003B38]" />
                  ) : (
                    <Share2 className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Monumental Visual & Floating Dimensional Spec Matrix */}
      <section className="w-full relative bg-white pb-6">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-4">
          <div className="relative w-full h-[460px] sm:h-[580px] lg:h-[680px] overflow-hidden bg-[#003B38]">
            <Image
              src={project.heroImage}
              alt={projectTitle}
              fill
              priority
              className="object-cover object-center hover:scale-105 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#002422]/80 via-[#002422]/20 to-transparent" />

            <div className="absolute top-4 start-4 bg-[#002422]/85 backdrop-blur-md px-4 py-1.5 text-white font-latin text-[11px] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#DC3202] animate-pulse" />
              <span>{project.coordinates}</span>
            </div>

            <div className="absolute bottom-14 right-6 left-6 hidden md:flex items-center justify-between text-white/80 font-latin text-[11px]">
              <p className="uppercase tracking-widest flex items-center gap-1.5">
                <BuildxWordmark variant="light" className="text-xs" />
                <span>Architecture &amp; Engineering Structural Index</span>
              </p>
              <p>{project.statusBannerText}</p>
            </div>
          </div>

          {/* 4 Floating Key Data Nodes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-[-48px] relative z-10">
            <div className="bg-white p-7 shadow-xl border border-[#C0C8C7]/25 hover:-translate-y-1 transition-transform duration-300">
              <div className="flex items-center justify-between text-[#B12600] mb-1">
                <span className="text-[11px] font-bold tracking-wider">
                  {isAr ? "المساحة البنائية الكلية" : "Total Built-Up Area"}
                </span>
                <Ruler className="w-5 h-5" />
              </div>
              <div className="font-latin text-4xl lg:text-[44px] text-[#002422] font-light leading-tight">
                {project.area}
              </div>
              <p className="text-xs text-[#404847] mt-1">
                {isAr ? project.areaSubtitle : project.areaSubtitleEn}
              </p>
            </div>

            <div className="bg-white p-7 shadow-xl border border-[#C0C8C7]/25 hover:-translate-y-1 transition-transform duration-300">
              <div className="flex items-center justify-between text-[#B12600] mb-1">
                <span className="text-[11px] font-bold tracking-wider">
                  {isAr ? "الموقع الجغرافي" : "Location"}
                </span>
                <MapPin className="w-5 h-5" />
              </div>
              <div className="text-2xl text-[#002422] font-semibold mt-1">
                {isAr ? project.location : project.locationEn}
              </div>
              <p className="text-xs text-[#404847] mt-1">
                {isAr ? project.locationDetail : project.locationDetailEn}
              </p>
            </div>

            <div className="bg-white p-7 shadow-xl border border-[#C0C8C7]/25 hover:-translate-y-1 transition-transform duration-300">
              <div className="flex items-center justify-between text-[#B12600] mb-1">
                <span className="text-[11px] font-bold tracking-wider">
                  {isAr ? "نطاق المقاولة" : "Contract Scope"}
                </span>
                <Wrench className="w-5 h-5" />
              </div>
              <div className="text-2xl text-[#002422] font-semibold mt-1">
                {isAr ? project.scopeType : project.scopeTypeEn}
              </div>
              <p className="text-xs text-[#404847] mt-1">
                {isAr ? project.scopeSubtitle : project.scopeSubtitleEn}
              </p>
            </div>

            <div className="bg-white p-7 shadow-xl border border-[#C0C8C7]/25 hover:-translate-y-1 transition-transform duration-300">
              <div className="flex items-center justify-between text-[#B12600] mb-1">
                <span className="text-[11px] font-bold tracking-wider">
                  {isAr ? "موعد التسليم المعتمد" : "Approved Handover"}
                </span>
                <CalendarCheck className="w-5 h-5" />
              </div>
              <div className="font-latin text-4xl lg:text-[44px] text-[#002422] font-light leading-tight">
                {project.deliveryDate}
              </div>
              <p className="text-xs text-[#404847] mt-1">
                {isAr ? project.deliverySubtitle : project.deliverySubtitleEn}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Project Overview & Engineering Factsheet Split */}
      <section className="w-full py-20 lg:py-24 bg-[#F7F4ED]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-[#B12600] font-latin text-xs font-bold uppercase tracking-wider">
                  <span>
                    {isAr ? "01 — المفهوم الهندسي" : "01 — ENGINEERING CONCEPT"}
                  </span>
                </div>
                <h2 className="text-3xl sm:text-4xl text-[#002422] font-bold leading-snug">
                  {isAr ? project.narrativeTitle : project.narrativeTitleEn}
                </h2>
              </div>

              <div className="space-y-4 text-base sm:text-lg text-[#404847] leading-relaxed text-justify">
                {(isAr ? project.narrativeParagraphs : project.narrativeParagraphsEn).map(
                  (paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  )
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                {project.highlights.map((item) => (
                  <div
                    key={item.titleEn}
                    className="p-4 bg-[#EBEFE9] border border-[#C0C8C7]/30"
                  >
                    {renderHighlightIcon(item.icon)}
                    <h4 className="text-sm font-bold text-[#002422]">
                      {isAr ? item.title : item.titleEn}
                    </h4>
                    <p className="text-xs text-[#404847] mt-1 leading-relaxed">
                      {isAr ? item.subtitle : item.subtitleEn}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Precision Project Factsheet Card */}
            <div className="lg:col-span-5">
              <div className="bg-white p-7 sm:p-9 shadow-lg relative overflow-hidden border border-[#C0C8C7]/30">
                <div className="w-full h-1.5 bg-[#FF4B1F] absolute top-0 inset-x-0" />
                <div className="flex items-center justify-between pb-4 mb-4">
                  <div>
                    <span className="font-latin text-[11px] text-[#B12600] font-bold uppercase tracking-wider">
                      TECHNICAL SPECIFICATION
                    </span>
                    <h3 className="text-xl text-[#002422] font-bold">
                      {isAr ? "بطاقة بيانات المشروع" : "Project Factsheet"}
                    </h3>
                  </div>
                  <BadgeCheck className="w-7 h-7 text-[#404847]" />
                </div>

                <div className="divide-y divide-[#E5E9E3] text-sm">
                  <div className="flex items-center justify-between py-3 gap-3">
                    <span className="text-[#404847]">
                      {isAr ? "المطور والمالك:" : "Developer & Owner:"}
                    </span>
                    <span className="text-[#002422] font-bold text-end">
                      {isAr ? project.factsheet.developer : project.factsheet.developerEn}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-3 gap-3">
                    <span className="text-[#404847]">
                      {isAr ? "الاستشاري الهندسي:" : "Engineering Consultant:"}
                    </span>
                    <span className="text-[#002422] font-semibold text-end">
                      {isAr ? project.factsheet.consultant : project.factsheet.consultantEn}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-3 gap-3">
                    <span className="text-[#404847]">
                      {isAr ? "المقاول العام المنفذ:" : "General Contractor:"}
                    </span>
                    <span className="text-[#002422] font-bold flex items-center gap-1.5">
                      <span className="w-2 h-2 bg-[#FF4B1F]" />
                      {isAr ? project.factsheet.contractor : project.factsheet.contractorEn}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-3 gap-3">
                    <span className="text-[#404847]">
                      {isAr ? "الارتفاع المعماري:" : "Architectural Height:"}
                    </span>
                    <span className="text-[#002422] font-semibold text-end">
                      {isAr ? project.factsheet.height : project.factsheet.heightEn}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-3 gap-3">
                    <span className="text-[#404847]">
                      {isAr ? "سعة مواقف السيارات:" : "Parking Capacity:"}
                    </span>
                    <span className="text-[#002422] font-semibold text-end">
                      {isAr ? project.factsheet.parking : project.factsheet.parkingEn}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-3 gap-3">
                    <span className="text-[#404847]">
                      {isAr ? "تصنيف الاستدامة:" : "Sustainability:"}
                    </span>
                    <span className="text-[#B12600] font-bold flex items-center gap-1 font-latin">
                      <BadgeCheck className="w-4 h-4" />
                      {project.factsheet.sustainability}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-3 gap-3">
                    <span className="text-[#404847]">
                      {isAr ? "سنة البدء / التسليم:" : "Timeline:"}
                    </span>
                    <span className="text-[#002422] font-semibold font-latin">
                      {project.factsheet.timeline}
                    </span>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-[#F0F5EF] flex items-center gap-3">
                  <Compass className="w-6 h-6 text-[#003B38] shrink-0" />
                  <div className="text-xs text-[#404847] leading-relaxed">
                    <span className="font-bold text-[#002422] block">
                      {isAr
                        ? "فحص السلامة الإنشائية الدوري:"
                        : "Periodic Structural Safety Audit:"}
                    </span>
                    {isAr ? project.factsheet.safetyNote : project.factsheet.safetyNoteEn}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Comprehensive Scope of Work */}
      <section className="w-full py-20 lg:py-24 bg-[#F0F5EF]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="space-y-1 max-w-2xl">
              <p className="font-latin text-[11px] text-[#B12600] font-bold uppercase tracking-widest">
                {isAr
                  ? "02 — القدرات والتنفيذ الميداني"
                  : "02 — FIELD CAPABILITIES & EXECUTION"}
              </p>
              <h2 className="text-3xl sm:text-4xl text-[#002422] font-bold leading-snug">
                {isAr
                  ? "نطاق الأعمال والحلول الهندسية المنفذة"
                  : "Scope of Work & Executed Engineering Solutions"}
              </h2>
              <p className="text-sm sm:text-base text-[#404847]">
                {isAr
                  ? "تطبيق أدق معايير الحوكمة الهندسية عبر فرق متخصصة في الإشراف والإدارة الإنشائية المتكاملة."
                  : "Applying strict engineering governance through specialized structural and MEP supervision teams."}
              </p>
            </div>
            <div className="text-sm font-semibold text-[#404847] flex items-center gap-2">
              <span>
                {isAr ? "4 حزم هندسية متكاملة" : "4 Integrated Engineering Packages"}
              </span>
              <span className="w-8 h-[2px] bg-[#FF4B1F]" />
            </div>
          </div>

          <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {project.scopes.map((scope) => (
              <div
                key={scope.indexEn}
                className="bg-white p-7 relative flex flex-col justify-between group hover:-translate-y-1.5 transition-all duration-300 border border-[#C0C8C7]/30"
              >
                <div className="w-full h-1 bg-[#FF4B1F] absolute top-0 inset-x-0 opacity-80 group-hover:opacity-100 transition-opacity" />
                <div>
                  <div className="w-12 h-12 bg-[#E5E9E3] flex items-center justify-center text-[#002422] mb-4 group-hover:bg-[#002422] group-hover:text-white transition-colors">
                    {renderScopeIcon(scope.icon)}
                  </div>
                  <span className="text-[11px] text-[#B12600] font-bold block mb-1 font-latin">
                    {isAr ? scope.index : scope.indexEn}
                  </span>
                  <h3 className="text-lg text-[#002422] font-bold mb-2">
                    {isAr ? scope.title : scope.titleEn}
                  </h3>
                  <p className="text-xs text-[#404847] leading-relaxed">
                    {isAr ? scope.description : scope.descriptionEn}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-[#E5E9E3] flex items-center justify-between text-xs text-[#002422] font-semibold">
                  <span>{isAr ? scope.metric : scope.metricEn}</span>
                  <ArrowIcon className="w-4 h-4 text-[#FF4B1F]" />
                </div>
              </div>
            ))}
          </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Architectural Gallery Showcase */}
      <section className="w-full py-20 lg:py-24 bg-[#F7F4ED]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="font-latin text-[11px] text-[#B12600] font-bold uppercase tracking-widest block mb-1">
                {isAr ? "03 — التوثيق البصري" : "03 — VISUAL DOCUMENTATION"}
              </span>
              <h2 className="text-3xl sm:text-4xl text-[#002422] font-bold leading-snug">
                {isAr
                  ? "معرض الصور واللقطات الهندسية"
                  : "Architectural Gallery & Site Shots"}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {[
                { key: "all", labelAr: "الكل", labelEn: "All" },
                {
                  key: "facades",
                  labelAr: "الواجهات الخارجية",
                  labelEn: "Exterior Facades",
                },
                {
                  key: "entrances",
                  labelAr: "المداخل والبهو",
                  labelEn: "Entrances & Lobby",
                },
                {
                  key: "urban",
                  labelAr: "المحيط العمراني",
                  labelEn: "Urban Context",
                },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() =>
                    setGalleryFilter(tab.key as "all" | "facades" | "entrances" | "urban")
                  }
                  className={`px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    galleryFilter === tab.key
                      ? "bg-[#002422] text-white"
                      : "bg-[#EBEFE9] text-[#181D19] hover:bg-[#E5E9E3]"
                  }`}
                >
                  {isAr ? tab.labelAr : tab.labelEn}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-8 relative group overflow-hidden bg-[#003B38] h-[380px] md:h-[540px]">
              <Image
                src={mainGalleryItem.src}
                alt={mainGalleryItem.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#002422]/85 via-transparent to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-6 right-6 left-6 flex items-end justify-between text-white">
                <div>
                  <span className="text-[11px] text-[#FFDAD2] block mb-1">
                    {isAr ? mainGalleryItem.eyebrow : mainGalleryItem.eyebrowEn}
                  </span>
                  <h4 className="text-lg sm:text-xl font-bold">
                    {isAr ? mainGalleryItem.title : mainGalleryItem.titleEn}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxImage({
                      src: mainGalleryItem.src,
                      title: isAr ? mainGalleryItem.title : mainGalleryItem.titleEn,
                    })
                  }
                  aria-label={isAr ? "تكبير الصورة" : "Expand Image"}
                  className="w-10 h-10 bg-white/20 backdrop-blur-md flex items-center justify-center hover:bg-[#FF4B1F] transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="md:col-span-4 flex flex-col gap-6">
              {companionGalleryItems.map((item) => (
                <div
                  key={item.titleEn}
                  onClick={() =>
                    setLightboxImage({
                      src: item.src,
                      title: isAr ? item.title : item.titleEn,
                    })
                  }
                  className="relative group overflow-hidden bg-[#003B38] h-[200px] md:h-[258px] cursor-pointer"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#002422]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-4 right-4 left-4 text-white">
                    <span className="text-[11px] text-[#FFDAD2]">
                      {isAr ? item.eyebrow : item.eyebrowEn}
                    </span>
                    <h5 className="text-sm font-bold truncate mt-0.5">
                      {isAr ? item.title : item.titleEn}
                    </h5>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Project Progress Tracker & Execution Timeline */}
      <section className="w-full py-20 lg:py-24 bg-[#F0F5EF]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="bg-white p-7 sm:p-10 shadow-md border border-[#C0C8C7]/30">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 mb-6">
              <div>
                <span className="font-latin text-[11px] text-[#B12600] font-bold uppercase tracking-widest block mb-1">
                  {isAr
                    ? "04 — مؤشرات الإنجاز الميداني"
                    : "04 — FIELD PROGRESS TRACKER"}
                </span>
                <h2 className="text-2xl sm:text-3xl text-[#002422] font-bold">
                  {isAr
                    ? "مراحل التنفيذ والجدول الزمني"
                    : "Execution Milestones & Schedule"}
                </h2>
              </div>

              <div className="flex items-center gap-6">
                <div className={isAr ? "text-right" : "text-left"}>
                  <span className="text-[11px] text-[#404847] block">
                    {isAr ? "معدل الإنجاز الإجمالي" : "Overall Completion"}
                  </span>
                  <span className="font-latin text-4xl text-[#B12600] font-bold">
                    {project.progressPercent}%
                  </span>
                </div>
                <div className="w-24 h-24 relative flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                    <path
                      className="text-[#DFE4DE] stroke-current"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      strokeWidth="3"
                    />
                    <path
                      className="text-[#B12600] stroke-current"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      strokeDasharray={`${project.progressPercent}, 100`}
                      strokeLinecap="square"
                      strokeWidth="3"
                    />
                  </svg>
                  <span className="absolute font-latin text-sm font-bold text-[#002422]">
                    {project.progressPercent}%
                  </span>
                </div>
              </div>
            </div>

            <div className="w-full bg-[#E5E9E3] h-3 overflow-hidden mb-10">
              <div
                className="bg-[#B12600] h-full transition-all duration-1000 ease-out"
                style={{ width: `${project.progressPercent}%` }}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {project.milestones.map((m) => (
                <div
                  key={m.stageEn}
                  className={`p-4 flex flex-col justify-between border border-[#C0C8C7]/30 ${
                    m.state === "active"
                      ? "bg-[#FFDAD2]/40 border-[#FF4B1F]/40"
                      : m.state === "pending"
                      ? "bg-[#F7F4ED] opacity-80"
                      : "bg-[#F7F4ED]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] text-[#404847] font-semibold">
                        {isAr ? m.stage : m.stageEn}
                      </span>
                      {m.state === "completed" && (
                        <CheckCircle2 className="w-4 h-4 text-[#B12600]" />
                      )}
                      {m.state === "active" && (
                        <RefreshCw className="w-4 h-4 text-[#B12600] animate-spin" />
                      )}
                      {m.state === "pending" && (
                        <Clock className="w-4 h-4 text-[#404847]" />
                      )}
                    </div>
                    <h4 className="text-sm font-bold text-[#002422]">
                      {isAr ? m.title : m.titleEn}
                    </h4>
                    <p className="text-xs text-[#404847] mt-1">
                      {isAr ? m.subtitle : m.subtitleEn}
                    </p>
                  </div>
                  <div
                    className={`mt-4 pt-2 text-xs font-bold ${
                      m.state === "active"
                        ? "text-[#B12600]"
                        : m.state === "pending"
                        ? "text-[#404847]"
                        : "text-[#002422]"
                    }`}
                  >
                    {isAr ? m.statusLabel : m.statusLabelEn}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Related Projects Section */}
      <section className="w-full py-20 lg:py-24 bg-[#F7F4ED]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[11px] text-[#B12600] font-bold uppercase tracking-widest block mb-1">
                {isAr ? "محفظة الإنجازات" : "PORTFOLIO"}
              </span>
              <h2 className="text-3xl sm:text-4xl text-[#002422] font-bold leading-snug">
                {isAr
                  ? "مشاريع هندسية أخرى قد تهمك"
                  : "Other Engineering Projects of Interest"}
              </h2>
            </div>
            <Link
              href="/#projects"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#B12600] hover:text-[#002422] transition-colors"
            >
              <span>{isAr ? "استعراض كافة المشاريع" : "Explore All Projects"}</span>
              <ArrowIcon className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {relatedProjects.map((rel) => (
              <Link
                key={rel.slug}
                href={`/projects/${rel.slug}`}
                className="group bg-white overflow-hidden border border-[#C0C8C7]/30 hover:border-[#003B38] transition-all duration-300 block"
              >
                <div className="relative h-[320px] overflow-hidden bg-[#003B38]">
                  <Image
                    src={rel.heroImage}
                    alt={isAr ? rel.title : rel.titleEn}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute top-4 start-4 bg-[#002422]/85 backdrop-blur-md px-3 py-1 text-white text-[11px] font-semibold">
                    {isAr ? rel.category : rel.categoryEn}
                  </div>
                </div>
                <div className="p-7 space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#404847]">
                    <span>{isAr ? rel.locationDetail : rel.locationDetailEn}</span>
                    <span className="font-latin">
                      {rel.area} m²
                    </span>
                  </div>
                  <h3 className="text-xl text-[#002422] font-bold group-hover:text-[#B12600] transition-colors">
                    {isAr ? rel.title : rel.titleEn}
                  </h3>
                  <p className="text-sm text-[#404847] leading-relaxed">
                    {isAr ? rel.shortDescription : rel.shortDescriptionEn}
                  </p>
                  <div className="pt-2 inline-flex items-center gap-2 text-xs font-bold text-[#002422] group-hover:text-[#B12600] transition-colors">
                    <span>{isAr ? "عرض تفاصيل المشروع" : "View Project Details"}</span>
                    <ArrowIcon className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. High-Impact Architecture Consultation Banner */}
      <section className="w-full bg-[#003B38] text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-drafting-dots" />
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="text-xs text-[#FFDAD2] font-bold uppercase tracking-widest block">
                {isAr ? "شراكة هندسية مستدامة" : "SUSTAINABLE ENGINEERING PARTNERSHIP"}
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold leading-snug">
                {isAr
                  ? "هل تخطط لمشروعك التجاري أو الإداري القادم؟"
                  : "Planning Your Next Commercial or Executive Landmark?"}
              </h2>
              <p className="text-base sm:text-lg text-[#9ED0CB] max-w-2xl leading-relaxed">
                {isAr
                  ? "فريق buildx الهندسي والاستشاري جاهز لتحويل مخططاتك الطموحة إلى صرح ملموس يخضع لأعلى معايير الإتقان الزمني والدقة الإنشائية."
                  : "The buildx engineering and advisory team is ready to transform your ambitious blueprints into a landmark built with strict schedule and structural precision."}
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col justify-start lg:justify-end gap-3">
              <button
                type="button"
                onClick={openConsultation}
                className="inline-flex items-center justify-center gap-2 h-14 px-8 bg-[#FF4B1F] text-white text-sm font-bold rounded-md border border-[#FF7A59]/50 hover:bg-white hover:text-[#002422] hover:border-white transition-all duration-300 shadow-xl cursor-pointer"
              >
                <Handshake className="w-5 h-5" />
                <span>
                  {isAr
                    ? "احجز جلسة استشارية متخصصة"
                    : "Book a Specialized Consultation"}
                </span>
              </button>
              <p className="text-xs text-[#9ED0CB] text-center lg:text-start">
                {isAr
                  ? "استجابة فورية خلال 24 ساعة عمل مع كبير مهندسي المشاريع."
                  : "Immediate response within 24 business hours with a Lead Project Engineer."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-[#002422] border border-white/20 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3 bg-[#092F2D] text-white">
              <h4 className="text-sm font-bold">{lightboxImage.title}</h4>
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                className="p-1.5 hover:bg-[#FF4B1F] transition-colors cursor-pointer"
                aria-label={isAr ? "إغلاق" : "Close"}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative h-[65vh] w-full">
              <Image
                src={lightboxImage.src}
                alt={lightboxImage.title}
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
