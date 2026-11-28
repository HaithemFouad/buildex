"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Building2,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  Home,
  TrendingUp,
  ClipboardCheck,
  CalendarClock,
  Scale,
  BadgeCheck,
  Building,
  Box,
  ShieldAlert,
  Leaf,
  ShieldCheck,
  Calendar,
  FileText,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { useConsultationModals } from "@/components/ConsultationProvider";
import { Reveal } from "@/components/Reveal";

type ServiceCategory =
  | "all"
  | "contracting"
  | "fitout"
  | "pmo"
  | "development"
  | "consulting";

export default function ServicesPage() {
  const { locale, isRtl } = useLanguage();
  const isAr = locale === "ar";
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const { openConsultation, openBrochure } = useConsultationModals();
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>("all");

  const tabs: { key: ServiceCategory; labelAr: string; labelEn: string }[] = [
    {
      key: "all",
      labelAr: "جميع الخدمات (عرض شامل)",
      labelEn: "All Services (Full View)",
    },
    {
      key: "contracting",
      labelAr: "المقاولات والإنشاءات الكبرى",
      labelEn: "General Contracting & Civil",
    },
    {
      key: "fitout",
      labelAr: "التشطيبات والتصميم الداخلي الفاخر",
      labelEn: "Luxury Fit-Out & Interiors",
    },
    {
      key: "pmo",
      labelAr: "إدارة المشروعات والرقابة الهندسية (PMO)",
      labelEn: "PMO & Engineering Governance",
    },
    {
      key: "development",
      labelAr: "التطوير والاستثمار العقاري",
      labelEn: "Real Estate Development",
    },
    {
      key: "consulting",
      labelAr: "الاستشارات والدراسات التخصصية",
      labelEn: "Advisory & Feasibility",
    },
  ];

  const isVisible = (cat: ServiceCategory) => {
    if (activeCategory === "all") return true;
    if (activeCategory === "consulting") {
      return cat === "pmo" || cat === "development";
    }
    return activeCategory === cat;
  };

  return (
    <div className="flex flex-col w-full text-[#181D19] bg-[#F7F4ED]">
      {/* 1. Header & Architectural Breadcrumbs Section */}
      <section className="relative w-full bg-[#F6FBF4] pt-12 pb-20 overflow-hidden border-b border-[#C0C8C7]/30">
        <div
          className="absolute inset-0 opacity-[0.035] pointer-events-none"
          style={{
            backgroundSize: "48px 48px",
            backgroundImage:
              "linear-gradient(to right, #002422 1px, transparent 1px), linear-gradient(to bottom, #002422 1px, transparent 1px)",
          }}
        />
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs font-semibold text-[#404847]"
            >
              <Link className="hover:text-[#B12600] transition-colors" href="/">
                {isAr ? "الرئيسية" : "Home"}
              </Link>
              <span className="opacity-40 font-latin">/</span>
              <Link className="hover:text-[#B12600] transition-colors" href="/#services">
                {isAr ? "خدماتنا" : "Services"}
              </Link>
              <span className="opacity-40 font-latin">/</span>
              <span className="text-[#002422] font-bold">
                {isAr
                  ? "استكشف جميع الخدمات الهندسية"
                  : "Explore All Engineering Services"}
              </span>
            </nav>

            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#E5E9E3] dark:bg-[#153937] rounded-full">
              <span className="w-2 h-2 rounded-full bg-[#DC3202] animate-pulse" />
              <span className="font-latin text-[11px] text-[#002422] dark:text-[#EEF5F3] uppercase font-semibold">
                {isAr
                  ? "حلول هندسية متكاملة • CAPABILITIES 2026"
                  : "INTEGRATED ENGINEERING • CAPABILITIES 2026"}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-12 bg-[#FF4B1F]" />
                <span className="font-latin text-[11px] uppercase tracking-widest text-[#B12600] font-bold">
                  EXPERTISE &amp; TECHNICAL EXCELLENCE
                </span>
              </div>
              <h1 className="text-3xl sm:text-5xl lg:text-[52px] lg:leading-[1.25] text-[#002422] font-bold tracking-tight">
                {isAr ? (
                  <>
                    منظومة خدمات هندسية وإنشائية متكاملة{" "}
                    <span className="text-[#FF4B1F]">ترتقي بمعايير البناء</span>
                  </>
                ) : (
                  <>
                    Integrated Engineering &amp; Construction{" "}
                    <span className="text-[#FF4B1F]">Elevating Build Standards</span>
                  </>
                )}
              </h1>
            </div>
            <div className="lg:col-span-4 pb-1">
              <p className="text-sm sm:text-base text-[#404847] leading-relaxed">
                {isAr
                  ? "نكرّس في buildex عقوداً من الممارسات الإنشائية المتقدمة والأنظمة المعمارية المبتكرة لنقدم لشركائنا حلولاً استراتيجية شاملة؛ تبدأ من دراسات الجدوى الفنية والتطوير، مروراً بالمقاولات العامة والتشطيبات فائقة الدقة، وصولاً لإدارة المشروعات الكبرى وتشغيلها."
                  : "At buildex, we dedicate decades of advanced structural practice to deliver end-to-end solutions—from technical feasibility and development to turnkey contracting, luxury fit-out, and PMO governance."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Capabilities Metric Strip */}
      <section className="w-full bg-[#003B38] text-white py-4 relative z-20 shadow-xl">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-4 py-4">
            <div className="p-4 md:border-s md:border-white/15 space-y-1">
              <div className="text-[11px] text-[#74A5A1] tracking-wider uppercase font-semibold">
                {isAr ? "تصنيف المقاولات المعتمد" : "Certified Grade"}
              </div>
              <div className="font-latin text-3xl sm:text-4xl font-light text-[#B9ECE7]">
                Class A1
              </div>
              <p className="text-xs text-[#74A5A1]">
                {isAr
                  ? "الفئة الأولى للمشاريع القومية والشاهقة"
                  : "First-class national & high-rise license"}
              </p>
            </div>

            <div className="p-4 md:border-s md:border-white/15 space-y-1">
              <div className="text-[11px] text-[#74A5A1] tracking-wider uppercase font-semibold">
                {isAr ? "المشاريع المنجزة بنجاح" : "Completed Projects"}
              </div>
              <div className="font-latin text-3xl sm:text-4xl font-light text-white">
                +120
              </div>
              <p className="text-xs text-[#74A5A1]">
                {isAr
                  ? "صروح معمارية وتجارية وسكنية متكاملة"
                  : "Commercial, residential & mixed-use landmarks"}
              </p>
            </div>

            <div className="p-4 md:border-s md:border-white/15 space-y-1">
              <div className="text-[11px] text-[#74A5A1] tracking-wider uppercase font-semibold">
                {isAr ? "مساحات مسلّمة بالكامل" : "Delivered Area"}
              </div>
              <div className="font-latin text-3xl sm:text-4xl font-light text-[#B9ECE7]">
                +850K <span className="text-xl font-normal">m²</span>
              </div>
              <p className="text-xs text-[#74A5A1]">
                {isAr
                  ? "مسطحات خرسانية وبنائية ذات كفاءة مستدامة"
                  : "Sustainable structural & built-up footprints"}
              </p>
            </div>

            <div className="p-4 md:border-s md:border-white/15 space-y-1">
              <div className="text-[11px] text-[#74A5A1] tracking-wider uppercase font-semibold">
                {isAr ? "الالتزام الزمني التعاقدي" : "On-Time Delivery"}
              </div>
              <div className="font-latin text-3xl sm:text-4xl font-light text-[#FFDAD2]">
                99.4%
              </div>
              <p className="text-xs text-[#74A5A1]">
                {isAr
                  ? "دقة الإنجاز بفضل حوكمة الـ PMO الرصينة"
                  : "Schedule precision via PMO governance"}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Sticky Category Filter Tabs */}
      <section className="w-full bg-[#F0F5EF]/95 py-4 sticky top-[88px] z-30 shadow-sm backdrop-blur-md border-b border-[#C0C8C7]/30">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 overflow-x-auto">
          <div className="flex items-center gap-2 min-w-max pb-1">
            {tabs.map((tab) => {
              const active = activeCategory === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveCategory(tab.key)}
                  className={`px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-md border transition-all cursor-pointer ${
                    active
                      ? "bg-[#002422] text-white border-[#002422] shadow-sm"
                      : "bg-white/70 text-[#404847] border-[#C0C8C7]/40 hover:text-[#002422] hover:bg-[#E5E9E3]"
                  }`}
                >
                  {isAr ? tab.labelAr : tab.labelEn}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Detailed Services Grid */}
      <section className="w-full bg-[#F7F4ED] py-16 lg:py-20">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-16">
          {/* SERVICE 01: General Contracting */}
          {isVisible("contracting") && (
            <Reveal>
              <article className="group bg-white shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden border border-[#C0C8C7]/30">
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  <div className="lg:col-span-7 relative min-h-[380px] lg:min-h-[500px] overflow-hidden bg-[#002422]">
                    <Image
                      src="/images/project-verdi.jpg"
                      alt="General Contracting"
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#002422]/85 via-[#002422]/20 to-transparent" />

                    <div className="absolute bottom-6 right-6 left-6 p-4 bg-white/95 backdrop-blur-md shadow-lg flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <Building2 className="w-6 h-6 text-[#FF4B1F]" />
                        <div>
                          <h4 className="text-sm text-[#002422] font-bold">
                            {isAr
                              ? "برج فيردي للأعمال (REF—VERDI-01)"
                              : "Verdi Business Tower (REF—VERDI-01)"}
                          </h4>
                          <p className="text-xs text-[#404847]">
                            {isAr
                              ? "القاهرة الجديدة — التجمع الخامس"
                              : "New Cairo — Fifth Settlement"}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-[11px] font-semibold text-[#002422]">
                        <span className="bg-[#E5E9E3] px-2.5 py-1">
                          {isAr ? "خرسانة C50 عالية المقاومة" : "C50 High-Strength Concrete"}
                        </span>
                        <span className="bg-[#E5E9E3] px-2.5 py-1">
                          {isAr ? "شهادة LEED الذهبية" : "LEED Gold Candidate"}
                        </span>
                      </div>
                    </div>

                    <div className="absolute top-6 start-6 px-3 py-1 bg-[#B12600] text-white font-latin text-[11px] font-bold tracking-widest">
                      01 — STRUCTURAL &amp; TURNKEY
                    </div>
                  </div>

                  <div className="lg:col-span-5 p-7 lg:p-10 flex flex-col justify-between bg-white">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-latin text-[11px] text-[#B12600] font-bold tracking-wider uppercase">
                          GENERAL CONTRACTING
                        </span>
                        <span className="font-latin text-[11px] text-[#404847]">
                          ACI 318 / ECP 203
                        </span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl text-[#002422] font-bold mb-3 leading-snug">
                        {isAr
                          ? "المقاولات العامة والإنشاءات المتكاملة"
                          : "General Contracting & Integrated Structures"}
                      </h2>
                      <p className="text-sm sm:text-base text-[#404847] mb-6 leading-relaxed">
                        {isAr
                          ? "تنفيذ الأبراج الشاهقة والمجمعات السكنية والمراكز التجارية وفق أعلى كودات البناء الدولية، مع إدارة هندسية متكاملة تضمن السلامة الهيكلية والصلابة المعمارية لعقود قادمة."
                          : "Executing high-rise towers, residential compounds, and commercial hubs to international structural codes with end-to-end site engineering."}
                      </p>

                      <div className="space-y-3 mb-6">
                        <h4 className="text-xs text-[#002422] font-bold flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-[#FF4B1F]" />
                          {isAr ? "نطاقات التنفيذ التخصصية:" : "Specialized Execution Scopes:"}
                        </h4>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[#404847] text-xs">
                          {[
                            isAr
                              ? "الخرسانات مسبقة الإجهاد (Post-Tension)"
                              : "Post-Tensioned Concrete Slabs",
                            isAr
                              ? "الأوتاد والأساسات العميقة المتخصصة"
                              : "Deep Pile Foundations",
                            isAr
                              ? "الواجهات الزجاجية الهيكلية المضاعفة"
                              : "Double-Glazed Curtain Walls",
                            isAr
                              ? "محطات الكهرو-ميكانيك (MEP) المركزية"
                              : "Central MEP & BMS Plants",
                          ].map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-[#FF4B1F] shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#E5E9E3] flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={openConsultation}
                        className="px-6 py-3 bg-[#FF4B1F] text-white text-xs sm:text-sm font-bold rounded-md border border-[#FF7A59]/50 hover:bg-[#002422] hover:border-[#002422] transition-colors duration-300 flex items-center gap-2 cursor-pointer"
                      >
                        <span>
                          {isAr
                            ? "طلب دراسة تنفيذ ومقايسة"
                            : "Request Execution & BoQ Study"}
                        </span>
                        <ArrowIcon className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          openBrochure(
                            isAr ? "المقاولات العامة والإنشاءات" : "General Contracting"
                          )
                        }
                        className="px-4 py-3 bg-[#EBEFE9] hover:bg-[#E5E9E3] text-[#002422] text-xs sm:text-sm font-semibold rounded-md border border-[#003B38]/20 transition-colors duration-200 cursor-pointer"
                      >
                        {isAr ? "كتيب المواصفات الفنية" : "Technical Specs PDF"}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          )}

          {/* SERVICE 02: Luxury Fit-Out & Interiors */}
          {isVisible("fitout") && (
            <Reveal>
              <article className="group bg-white shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden border border-[#C0C8C7]/30">
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  <div className="lg:col-span-5 p-7 lg:p-10 flex flex-col justify-between bg-white order-2 lg:order-1">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-latin text-[11px] text-[#B12600] font-bold tracking-wider uppercase">
                          LUXURY FIT-OUT &amp; INTERIORS
                        </span>
                        <span className="font-latin text-[11px] text-[#404847]">
                          PRESTIGE RESIDENTIAL &amp; HQ
                        </span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl text-[#002422] font-bold mb-3 leading-snug">
                        {isAr
                          ? "التشطيبات المعمارية الفاخرة والتصميم الداخلي"
                          : "Luxury Fit-Out & Interior Architecture"}
                      </h2>
                      <p className="text-sm sm:text-base text-[#404847] mb-6 leading-relaxed">
                        {isAr
                          ? "صياغة مساحات استثنائية تعكس روح الفخامة المطلقة للمقرات الإدارية والقصور والفلل الخاصة، مع التزام حرفي باختيار أندر خامات الرخام الطبيعي والتطعيمات الخشبية وأنظمة التحكم المؤتمتة."
                          : "Crafting bespoke executive headquarters and private residences with rare natural marble, custom millwork, and integrated smart-home automation."}
                      </p>

                      <div className="space-y-3 mb-6">
                        <h4 className="text-xs text-[#002422] font-bold flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-[#FF4B1F]" />
                          {isAr
                            ? "حلول التنفيذ الداخلي والديكور:"
                            : "Interior & Fit-Out Solutions:"}
                        </h4>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[#404847] text-xs">
                          {[
                            isAr
                              ? "الرسومات التنفيذية المعمارية (Shop Drawings)"
                              : "Detailed Architectural Shop Drawings",
                            isAr
                              ? "توريد وتركيب رخام ستاتوريو وكلكتا إيطالي"
                              : "Imported Italian Statuario & Calacatta Marble",
                            isAr
                              ? "أنظمة المنازل الذكية والتحكم البيئي (KNX)"
                              : "KNX Smart Home & Climate Automation",
                            isAr
                              ? "تكسيات صوتية وعزل متطور للمقرات وقاعات القرار"
                              : "Acoustic Cladding for Boardrooms",
                          ].map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-[#FF4B1F] shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#E5E9E3] flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={openConsultation}
                        className="px-6 py-3 bg-[#FF4B1F] text-white text-xs sm:text-sm font-bold rounded-md border border-[#FF7A59]/50 hover:bg-[#002422] hover:border-[#002422] transition-colors duration-300 flex items-center gap-2 cursor-pointer"
                      >
                        <span>
                          {isAr
                            ? "طلب كتالوج الأعمال ونماذج التشطيب"
                            : "Request Fit-Out Portfolio"}
                        </span>
                        <ArrowIcon className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={openConsultation}
                        className="px-4 py-3 bg-[#EBEFE9] hover:bg-[#E5E9E3] text-[#002422] text-xs sm:text-sm font-semibold rounded-md border border-[#003B38]/20 transition-colors duration-200 cursor-pointer"
                      >
                        {isAr ? "استشارة مهندس ديكور" : "Consult Interior Architect"}
                      </button>
                    </div>
                  </div>

                  <div className="lg:col-span-7 relative min-h-[380px] lg:min-h-[500px] overflow-hidden bg-[#002422] order-1 lg:order-2">
                    <Image
                      src="/images/project-villas.jpg"
                      alt="Luxury Fit-Out & Villas"
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#002422]/85 via-[#002422]/20 to-transparent" />

                    <div className="absolute bottom-6 right-6 left-6 p-4 bg-white/95 backdrop-blur-md shadow-lg flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <Home className="w-6 h-6 text-[#FF4B1F]" />
                        <div>
                          <h4 className="text-sm text-[#002422] font-bold">
                            {isAr
                              ? "مجمع فلل النخبة الخاصة (REF—ELITE-04)"
                              : "Elite Private Villas Enclave (REF—ELITE-04)"}
                          </h4>
                          <p className="text-xs text-[#404847]">
                            {isAr
                              ? "الشيخ زايد — تشطيب Ultra-Luxury متكامل"
                              : "Sheikh Zayed — Bespoke Ultra-Luxury"}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-[11px] font-semibold text-[#002422]">
                        <span className="bg-[#E5E9E3] px-2.5 py-1">
                          {isAr ? "رخام طبيعي بنسبة 100%" : "100% Natural Marble"}
                        </span>
                        <span className="bg-[#E5E9E3] px-2.5 py-1">
                          {isAr ? "نظام صوتيات مخفي" : "Concealed Smart Audio"}
                        </span>
                      </div>
                    </div>

                    <div className="absolute top-6 end-6 px-3 py-1 bg-[#002422] text-white font-latin text-[11px] font-bold tracking-widest">
                      02 — INTERIOR ARCHITECTURE
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          )}

          {/* SERVICE 03: PMO & Engineering Governance */}
          {isVisible("pmo") && (
            <Reveal>
              <article className="group bg-white shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden border border-[#C0C8C7]/30">
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  <div className="lg:col-span-5 bg-[#153937] text-white p-7 lg:p-10 flex flex-col justify-between relative overflow-hidden">
                    <div className="relative z-10 space-y-5">
                      <div className="flex items-center justify-between">
                        <span className="px-2.5 py-1 bg-[#FF4B1F] text-white font-latin text-[11px] font-bold">
                          PMO GOVERNANCE
                        </span>
                        <span className="font-latin text-[11px] text-[#74A5A1]">
                          ISO 9001 / PMI STANDARDS
                        </span>
                      </div>

                      <div>
                        <span className="text-[11px] text-[#B9ECE7] uppercase tracking-widest block mb-1">
                          {isAr
                            ? "حسابات التكلفة والرقابة الميدانية"
                            : "COST CONTROL & FIELD AUDITING"}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-bold text-white">
                          {isAr
                            ? "منهجية ضبط الجودة والمسار الحرج"
                            : "Quality & Critical Path Methodology"}
                        </h3>
                      </div>

                      <div className="p-4 bg-white/10 backdrop-blur-md space-y-3 border border-white/10">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-white">
                            {isAr
                              ? "متوسط ترشيد الهدر الإنشائي"
                              : "Average Waste Reduction"}
                          </span>
                          <span className="font-latin text-2xl font-bold text-[#B9ECE7]">
                            14.8%
                          </span>
                        </div>
                        <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                          <div
                            className="bg-[#B9ECE7] h-full rounded-full"
                            style={{ width: "85%" }}
                          />
                        </div>
                        <p className="text-xs text-[#9ED0CB] leading-relaxed">
                          {isAr
                            ? "عبر الهندسة القيمة (Value Engineering) ومطابقة جداول الكميات وتتبع مسارات التدفقات النقدية اللحظية."
                            : "Through Value Engineering, BoQ verification, and real-time cash-flow tracking."}
                        </p>
                      </div>

                      <div className="space-y-2 pt-2 text-xs text-[#9ED0CB]">
                        <div className="flex items-center justify-between py-2 border-b border-white/10">
                          <span>
                            {isAr ? "تقارير الـ QA/QC الأسبوعية" : "Weekly QA/QC Audits"}
                          </span>
                          <span className="text-white font-bold">
                            {isAr ? "0 خطأ تفاوت تسليح" : "Zero Rebar Tolerance"}
                          </span>
                        </div>
                        <div className="flex items-center justify-between py-2 border-b border-white/10">
                          <span>
                            {isAr
                              ? "برمجة المسار الحرج (Primavera P6)"
                              : "Primavera P6 Scheduling"}
                          </span>
                          <span className="text-white font-bold">
                            {isAr ? "تحديث أسبوعي معتمد" : "Certified Weekly Updates"}
                          </span>
                        </div>
                        <div className="flex items-center justify-between py-2 border-b border-white/10">
                          <span>
                            {isAr ? "مراجعة المستخلصات والمطالبات" : "Claims & IPC Auditing"}
                          </span>
                          <span className="text-white font-bold">
                            {isAr ? "حوكمة مالية صارمة" : "Strict Financial Governance"}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-6 relative z-10 flex items-center gap-2 text-xs text-[#B9ECE7]">
                      <BadgeCheck className="w-4 h-4 shrink-0" />
                      <span>
                        {isAr
                          ? "نظام إدارة معتمد طبقاً لأعلى اشتراطات FIDIC للمقاولات"
                          : "Certified governance aligned with FIDIC contracting standards"}
                      </span>
                    </div>
                  </div>

                  <div className="lg:col-span-7 p-7 lg:p-10 flex flex-col justify-between bg-white">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-latin text-[11px] text-[#B12600] font-bold tracking-wider uppercase">
                          PROJECT MANAGEMENT OFFICE
                        </span>
                        <span className="px-2.5 py-0.5 bg-[#EBEFE9] text-[#002422] font-latin text-[11px] font-bold">
                          03 — PMO EXCELLENCE
                        </span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl text-[#002422] font-bold mb-3 leading-snug">
                        {isAr
                          ? "إدارة المشروعات والرقابة الهندسية الشاملة"
                          : "Project Management & Engineering Supervision"}
                      </h2>
                      <p className="text-sm sm:text-base text-[#404847] mb-6 leading-relaxed">
                        {isAr
                          ? "نوفر لمالكي المشاريع والمطورين الاستثماريين ذراعاً هندسياً وإدارياً مستقلاً يضمن تنفيذ كل مرحلة وفق أدق المعايير الزمنية والمواصفات الفنية، مع الإشراف الميداني الشامل وإدارة العقود والمخاطر."
                          : "Providing developers and owners with an independent engineering arm ensuring every phase meets strict timelines, quality specs, and risk governance."}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                        {[
                          {
                            Icon: TrendingUp,
                            titleAr: "الهندسة القيمة وترشيد التكلفة",
                            titleEn: "Value Engineering & Cost Control",
                            descAr:
                              "إعادة دراسة الحلول الإنشائية والمواد لتحقيق أعلى وفر مالي دون المساس بمتانة المبنى وجودته.",
                            descEn:
                              "Optimizing structural solutions and materials for maximum savings without sacrificing strength.",
                          },
                          {
                            Icon: ClipboardCheck,
                            titleAr: "مراقبة الجودة الميدانية (QA/QC)",
                            titleEn: "Field QA/QC Inspection",
                            descAr:
                              "فحوصات مخبرية معتمدة للخرسانة وحديد التسليح واختبارات الإجهاد وسجلات التوثيق الميداني.",
                            descEn:
                              "Certified lab testing for concrete, rebar, and stress loads with full site documentation.",
                          },
                          {
                            Icon: CalendarClock,
                            titleAr: "تخطيط المسار الحرج والمخاطر",
                            titleEn: "Critical Path & Risk Planning",
                            descAr:
                              "محاكاة سيناريوهات التأخير والتنبؤ بالمعوقات التوريدية وتطوير خطط الإنعاش والتعويض الفوري.",
                            descEn:
                              "Schedule simulations, procurement bottleneck forecasting, and rapid recovery planning.",
                          },
                          {
                            Icon: Scale,
                            titleAr: "إدارة التعاقدات والمناقصات",
                            titleEn: "Contracts & Tenders (FIDIC)",
                            descAr:
                              "صياغة كراسات الشروط والمواصفات وتقييم عروض مقاولي الباطن والموردين وفق أصول FIDIC.",
                            descEn:
                              "Drafting RFPs, evaluating subcontractor bids, and administering FIDIC contracts.",
                          },
                        ].map(({ Icon, titleAr, titleEn, descAr, descEn }) => (
                          <div key={titleEn} className="p-4 bg-[#F0F5EF]">
                            <div className="w-8 h-8 rounded-full bg-[#002422]/10 flex items-center justify-center text-[#002422] mb-2">
                              <Icon className="w-4 h-4" />
                            </div>
                            <h4 className="text-xs sm:text-sm text-[#002422] font-bold mb-1">
                              {isAr ? titleAr : titleEn}
                            </h4>
                            <p className="text-xs text-[#404847] leading-relaxed">
                              {isAr ? descAr : descEn}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#E5E9E3] flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={openConsultation}
                        className="px-6 py-3 bg-[#FF4B1F] text-white text-xs sm:text-sm font-bold rounded-md border border-[#FF7A59]/50 hover:bg-[#002422] hover:border-[#002422] transition-colors duration-300 flex items-center gap-2 cursor-pointer"
                      >
                        <span>
                          {isAr
                            ? "طلب تدقيق أو إدارة مشروع"
                            : "Request Project Audit / PMO"}
                        </span>
                        <ArrowIcon className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={openConsultation}
                        className="px-4 py-3 bg-[#EBEFE9] hover:bg-[#E5E9E3] text-[#002422] text-xs sm:text-sm font-semibold rounded-md border border-[#003B38]/20 transition-colors duration-200 cursor-pointer"
                      >
                        {isAr
                          ? "حساب التكلفة التقديرية للإشراف"
                          : "Estimate Supervision Fees"}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          )}

          {/* SERVICE 04: Real Estate Development */}
          {isVisible("development") && (
            <Reveal>
              <article className="group bg-white shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden border border-[#C0C8C7]/30">
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  <div className="lg:col-span-7 relative min-h-[380px] lg:min-h-[500px] overflow-hidden bg-[#002422]">
                    <Image
                      src="/images/project-nakheel.jpg"
                      alt="Real Estate Development"
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#002422]/85 via-[#002422]/20 to-transparent" />

                    <div className="absolute bottom-6 right-6 left-6 p-4 bg-white/95 backdrop-blur-md shadow-lg flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <Building className="w-6 h-6 text-[#FF4B1F]" />
                        <div>
                          <h4 className="text-sm text-[#002422] font-bold">
                            {isAr
                              ? "كمبوند الأفق السكني المتكامل (REF—UFUQ-02)"
                              : "Al-Ufuq Residential Compound (REF—UFUQ-02)"}
                          </h4>
                          <p className="text-xs text-[#404847]">
                            {isAr
                              ? "مدينة 6 أكتوبر — تخطيط حضري متعدد الاستخدامات"
                              : "6th of October City — Mixed-Use Master Plan"}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-[11px] font-semibold text-[#002422]">
                        <span className="bg-[#E5E9E3] px-2.5 py-1">
                          {isAr ? "مساحة إجمالية 120,000 م²" : "120,000 m² Total Area"}
                        </span>
                        <span className="bg-[#E5E9E3] px-2.5 py-1">
                          {isAr ? "عائد استثماري IRR 28%" : "28% Target IRR"}
                        </span>
                      </div>
                    </div>

                    <div className="absolute top-6 start-6 px-3 py-1 bg-[#B12600] text-white font-latin text-[11px] font-bold tracking-widest">
                      04 — REAL ESTATE FEASIBILITY &amp; DEV
                    </div>
                  </div>

                  <div className="lg:col-span-5 p-7 lg:p-10 flex flex-col justify-between bg-white">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-latin text-[11px] text-[#B12600] font-bold tracking-wider uppercase">
                          DEVELOPMENT &amp; STRATEGY
                        </span>
                        <span className="font-latin text-[11px] text-[#404847]">
                          MASTER PLANNING &amp; ROI
                        </span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl text-[#002422] font-bold mb-3 leading-snug">
                        {isAr
                          ? "التطوير العقاري والدراسات الاستثمارية"
                          : "Real Estate Development & Investment Strategy"}
                      </h2>
                      <p className="text-sm sm:text-base text-[#404847] mb-6 leading-relaxed">
                        {isAr
                          ? "تحويل الأراضي والمساحات الخام إلى صروح عقارية رابحة؛ عبر دراسات الجدوى الفنية والتسويقية المعمقة، والتخطيط العمراني المستدام (Master Planning) وتنسيق الشراكات الاستثمارية."
                          : "Transforming raw land into profitable urban landmarks through deep technical feasibility, sustainable master planning, and joint-venture structuring."}
                      </p>

                      <div className="space-y-3 mb-6">
                        <h4 className="text-xs text-[#002422] font-bold flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-[#FF4B1F]" />
                          {isAr ? "حلول التطوير الاستثماري:" : "Development Advisory Scope:"}
                        </h4>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[#404847] text-xs">
                          {[
                            isAr
                              ? "دراسات أعلى وأفضل استخدام (Highest & Best Use)"
                              : "Highest & Best Use Studies",
                            isAr
                              ? "المخططات العامة وتوزيع الكثافات البنائية"
                              : "Master Plans & Density Allocation",
                            isAr
                              ? "إصدار التراخيص الوزارية والموافقات السيادية"
                              : "Ministerial Permits & Approvals",
                            isAr
                              ? "هيكلة الشراكات وصناديق الاستثمار العقاري"
                              : "Real Estate JVs & Fund Structuring",
                          ].map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-[#FF4B1F] shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#E5E9E3] flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={openConsultation}
                        className="px-6 py-3 bg-[#FF4B1F] text-white text-xs sm:text-sm font-bold rounded-md border border-[#FF7A59]/50 hover:bg-[#002422] hover:border-[#002422] transition-colors duration-300 flex items-center gap-2 cursor-pointer"
                      >
                        <span>
                          {isAr
                            ? "طلب دراسة جدوى استثمارية"
                            : "Request Feasibility Study"}
                        </span>
                        <ArrowIcon className="w-4 h-4" />
                      </button>
                      <Link
                        href="/projects/al-ufuq-compound"
                        className="px-4 py-3 bg-[#EBEFE9] hover:bg-[#E5E9E3] text-[#002422] text-xs sm:text-sm font-semibold rounded-md border border-[#003B38]/20 transition-colors duration-200"
                      >
                        {isAr ? "استعراض محفظة المشاريع" : "Explore Portfolio"}
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          )}
        </div>
      </section>

      {/* 5. Engineering Standards & Quality Pillars */}
      <section className="w-full bg-[#F0F5EF] py-20 border-t border-b border-[#C0C8C7]/30">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div>
                <span className="font-latin text-[11px] uppercase tracking-widest text-[#B12600] font-bold block mb-1">
                  ARCHITECTURAL PRESTIGE STANDARDS
                </span>
                <h2 className="text-3xl sm:text-4xl text-[#002422] font-bold leading-snug">
                  {isAr
                    ? "ركائز الجودة والمعايير الهندسية الصارمة"
                    : "Pillars of Quality & Engineering Rigor"}
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#404847] max-w-md leading-relaxed">
                {isAr
                  ? "لا مجال للمصادفة في منشآتنا. نعتمد بروتوكولات صارمة تتجاوز المتطلبات المحلية لتصل إلى المعايير القياسية العالمية."
                  : "Zero guesswork on our sites. Our protocols exceed local codes to meet international engineering benchmarks."}
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                num: "01",
                Icon: Box,
                titleAr: "نمذجة البناء الرقمي BIM",
                titleEn: "BIM & Digital Twin",
                descAr:
                  "تطبيق بيئة نمذجة ثلاثية الأبعاد متقدمة للكشف المبكر عن التعارضات (Clash Detection) وتنسيق شبكات الـ MEP قبل بدء الصب في الموقع.",
                descEn:
                  "3D BIM coordination for early clash detection and MEP integration prior to site pouring.",
                statAr: "دقة أبعاد 100%",
                statEn: "100% Spatial Accuracy",
                tag: "Autodesk Revit / Navisworks",
              },
              {
                num: "02",
                Icon: ShieldAlert,
                titleAr: "السلامة المهنية الصارمة",
                titleEn: "Zero-Incident HSE Safety",
                descAr:
                  "بيئة عمل آمنة خالية من الحوادث ومطابقة لاشتراطات OSHA العالمية، مع دورات تفتيش يومية وتدريب إلزامي لجميع أطقم العمل.",
                descEn:
                  "OSHA-aligned safety environment with daily site inspections and mandatory crew certification.",
                statAr: "+2.4M ساعة بلا إصابات",
                statEn: "2.4M+ Safe Man-Hours",
                tag: "ISO 45001 Certified",
              },
              {
                num: "03",
                Icon: Leaf,
                titleAr: "الاستدامة وكفاءة الطاقة",
                titleEn: "Sustainability & LEED",
                descAr:
                  "حلول ذكية لتقليل البصمة الكربونية وعزل حراري فائق للواجهات، مع أنظمة تدوير المياه الرمادية وحصاد الطاقة الشمسية المتجددة.",
                descEn:
                  "Low-carbon facade insulation, greywater recycling, and rooftop solar energy harvesting.",
                statAr: "وفر طاقة يصل إلى 35%",
                statEn: "Up to 35% Energy Savings",
                tag: "LEED Gold Compliant",
              },
              {
                num: "04",
                Icon: ShieldCheck,
                titleAr: "الضمان الإنشائي الممتد",
                titleEn: "Extended Structural Warranty",
                descAr:
                  "شهادات ضمان رسمية تغطي الهيكل الخرساني وعزل الرطوبة والأساسات حتى 10 سنوات، تدعمها وثائق فحص واختبارات معملية معتمدة.",
                descEn:
                  "10-year structural and waterproofing warranty backed by certified laboratory test records.",
                statAr: "ضمان هيكلي حتى 10 سنوات",
                statEn: "10-Year Structural Warranty",
                tag: "Certified Handover Dossier",
              },
            ].map((p, idx) => (
              <Reveal key={p.num} delay={idx * 90}>
                <div className="p-7 bg-white h-full border border-[#C0C8C7]/30 hover:border-[#003B38] transition-all duration-300 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="w-12 h-12 bg-[#EBEFE9] flex items-center justify-center text-[#002422]">
                        <p.Icon className="w-6 h-6" />
                      </span>
                      <span className="font-latin text-2xl font-light text-[#404847]/40">
                        {p.num}
                      </span>
                    </div>
                    <h3 className="text-lg text-[#002422] font-bold mb-2">
                      {isAr ? p.titleAr : p.titleEn}
                    </h3>
                    <p className="text-xs text-[#404847] leading-relaxed">
                      {isAr ? p.descAr : p.descEn}
                    </p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-[#E5E9E3] flex items-center justify-between text-[11px] text-[#B12600] font-bold">
                    <span>{isAr ? p.statAr : p.statEn}</span>
                    <span className="font-latin text-[#404847] font-medium">{p.tag}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Service Engagement Roadmap */}
      <section className="w-full bg-[#F7F4ED] py-20">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
              <span className="font-latin text-[11px] uppercase tracking-widest text-[#B12600] font-bold">
                PROJECT LIFECYCLE ROADMAP
              </span>
              <h2 className="text-3xl sm:text-4xl text-[#002422] font-bold leading-snug">
                {isAr
                  ? "رحلة التعاقد والتحول من المخطط إلى الصرح المنجز"
                  : "Contracting Journey from Blueprint to Built Landmark"}
              </h2>
              <p className="text-sm sm:text-base text-[#404847]">
                {isAr
                  ? "نتبع نموذج عمل تنفيذي شفاف يحمي استثماراتكم ويضمن وضوح المهام والتكاليف في كل لحظة."
                  : "A transparent execution model safeguarding your investment with clear deliverables at every stage."}
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-[#C0C8C7]/40 -translate-y-8 z-0" />
            {[
              {
                step: "01",
                active: false,
                orange: false,
                titleAr: "تقديم المخططات والطلب",
                titleEn: "Brief & Blueprint Intake",
                descAr:
                  "استلام متطلباتكم الفنية أو مخططات المشروع المبدئية عبر قنواتنا الآمنة وتوقيع اتفاقية السرية المهنية (NDA).",
                descEn:
                  "Secure submission of your technical brief and preliminary drawings under a mutual NDA.",
                timeAr: "المدة: 24 - 48 ساعة",
                timeEn: "Duration: 24 - 48 Hours",
              },
              {
                step: "02",
                active: false,
                orange: false,
                titleAr: "الجلسة الفنية والمعاينة",
                titleEn: "Technical Session & Site Visit",
                descAr:
                  "جلسة عمل هندسية مكثفة مع كبار استشاريينا لتقييم الموقع ميدانياً وتحليل التربة وإمكانات التصميم المتكامل.",
                descEn:
                  "On-site assessment, geotechnical review, and structural feasibility workshop with senior leads.",
                timeAr: "المدة: 3 - 5 أيام عمل",
                timeEn: "Duration: 3 - 5 Business Days",
              },
              {
                step: "03",
                active: false,
                orange: false,
                titleAr: "المقايسة والبرنامج الزمني",
                titleEn: "BoQ & Master Schedule",
                descAr:
                  "تقديم دراسة مقايسة تفصيلية (BOQ) مع جدول التدفقات النقدية ومخطط بريمافيرا الزمني الحرج المعتمد.",
                descEn:
                  "Delivering a detailed BoQ, cash-flow schedule, and approved Primavera critical-path baseline.",
                timeAr: "المدة: 7 - 10 أيام عمل",
                timeEn: "Duration: 7 - 10 Business Days",
              },
              {
                step: "04",
                active: true,
                orange: true,
                titleAr: "التعاقد وانطلاق التنفيذ",
                titleEn: "Contracting & Mobilization",
                descAr:
                  "توقيع العقد الإنشائي المعتمد، استخراج تراخيص الموقع، حشد المعدات الثقيلة وانطلاق أعمال الحفر والأساسات.",
                descEn:
                  "Contract signing, site permitting, heavy equipment mobilization, and foundation works kickoff.",
                timeAr: "تجهيز الموقع: فور التوقيع",
                timeEn: "Mobilization: Immediate",
              },
            ].map((item, idx) => (
              <Reveal key={item.step} delay={idx * 100}>
                <div className="relative z-10 bg-white h-full p-7 border border-[#C0C8C7]/30 hover:border-[#003B38] transition-all">
                  <div
                    className={`w-12 h-12 font-latin text-sm font-bold flex items-center justify-center mb-4 shadow-sm ${
                      item.orange
                        ? "bg-[#FF4B1F] text-white"
                        : idx === 0
                        ? "bg-[#002422] text-white"
                        : "bg-[#E5E9E3] text-[#002422]"
                    }`}
                  >
                    {item.step}
                  </div>
                  <h3 className="text-lg text-[#002422] font-bold mb-2">
                    {isAr ? item.titleAr : item.titleEn}
                  </h3>
                  <p className="text-xs text-[#404847] leading-relaxed">
                    {isAr ? item.descAr : item.descEn}
                  </p>
                  <div className="mt-4 pt-2 text-xs text-[#B12600] font-semibold">
                    {isAr ? item.timeAr : item.timeEn}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Call to Action Banner */}
      <section className="w-full bg-[#002422] text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.06] pointer-events-none bg-drafting-dots" />
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 relative z-10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-[#FFDAD2] animate-ping" />
                  <span className="font-latin text-[11px] text-[#B9ECE7] uppercase tracking-wider font-bold">
                    {isAr
                      ? "استشارة هندسية واستثمارية فورية"
                      : "IMMEDIATE ENGINEERING & INVESTMENT ADVISORY"}
                  </span>
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-[44px] lg:leading-[1.25] text-white font-bold tracking-tight">
                  {isAr
                    ? "هل لديك مشروع هندسي أو استثماري قادم؟"
                    : "Planning an Upcoming Engineering or Real Estate Project?"}
                </h2>
                <p className="text-base sm:text-lg text-[#74A5A1] max-w-2xl leading-relaxed">
                  {isAr
                    ? "فريق كبار المهندسين والاستشاريين في buildx جاهز لدراسة متطلبات مشروعك، ومراجعة كراسات الشروط، وتقديم العرض الفني والمالي المتكامل في أسرع وقت."
                    : "Our senior engineers at buildx are ready to review your project requirements, RFP documents, and deliver a comprehensive technical & financial proposal."}
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={openConsultation}
                  className="w-full inline-flex items-center justify-center gap-2 h-14 px-6 bg-[#FF4B1F] text-white text-sm font-bold rounded-md border border-[#FF7A59]/50 hover:bg-white hover:text-[#002422] hover:border-white transition-all duration-300 shadow-xl cursor-pointer"
                >
                  <Calendar className="w-5 h-5" />
                  <span>
                    {isAr
                      ? "احجز استشارة هندسية الآن"
                      : "Book Engineering Consultation"}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    openBrochure(isAr ? "ملف قدرات buildex" : "buildex Capabilities")
                  }
                  className="w-full inline-flex items-center justify-center gap-2 h-12 px-6 bg-white/10 text-white text-sm font-semibold rounded-md border border-white/25 hover:bg-white/20 transition-all duration-200 cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>
                    {isAr ? "تحميل ملف القدرات (PDF)" : "Download Capabilities (PDF)"}
                  </span>
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
