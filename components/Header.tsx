"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sun, Moon, Menu, X, ArrowLeft, ArrowRight } from "lucide-react";
import { BuildxLogo } from "./BuildxLogo";
import { useLanguage } from "./LanguageProvider";
import { useTheme } from "./ThemeProvider";

const SECTION_IDS = ["hero", "services", "projects", "why-us", "methodology"] as const;
type SectionId = (typeof SECTION_IDS)[number];

export function Header() {
  const pathname = usePathname();
  const { locale, setLocale, isRtl } = useLanguage();
  const { isDark, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>("hero");

  const isProjectsRoute = pathname.startsWith("/projects");
  const isServicesRoute = pathname.startsWith("/services");
  const isConsultationRoute = pathname.startsWith("/consultation");
  const isHomeRoute = pathname === "/";

  // ScrollSpy on Home page
  useEffect(() => {
    if (!isHomeRoute) return;

    const handleScroll = () => {
      const scrollY = window.scrollY + 140; // offset for 88px sticky header
      let current: SectionId = "hero";

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.offsetTop;
        if (scrollY >= top) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHomeRoute]);

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, sectionId?: SectionId) => {
      setMobileOpen(false);
      if (isHomeRoute && sectionId) {
        e.preventDefault();
        setActiveSection(sectionId);
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    },
    [isHomeRoute]
  );

  const navLinks: {
    href: string;
    label: string;
    active: boolean;
    sectionId?: SectionId;
  }[] =
    locale === "ar"
      ? [
        {
          href: "/#hero",
          label: "الرئيسية",
          sectionId: "hero",
          active: isHomeRoute && activeSection === "hero",
        }, {
          href: "/#services",
          label: "خدماتنا",
          sectionId: "services",
          active: isServicesRoute || (isHomeRoute && activeSection === "services"),
        },
        {
          href: isHomeRoute ? "/#projects" : "/projects/verdi-tower",
          label: "مشاريعنا",
          sectionId: isHomeRoute ? "projects" : undefined,
          active: isProjectsRoute || (isHomeRoute && activeSection === "projects"),
        },
        {
          href: "/#why-us",
          label: "من نحن",
          sectionId: "why-us",
          active: isHomeRoute && activeSection === "why-us",
        },
        {
          href: "/#methodology",
          label: "منهجيتنا",
          sectionId: "methodology",
          active: isHomeRoute && activeSection === "methodology",
        },
        {
          href: "/consultation",
          label: "الاستشارات",
          active: isConsultationRoute,
        },
      ]
      : [
        {
          href: "/#hero",
          label: "Home",
          sectionId: "hero",
          active: isHomeRoute && activeSection === "hero",
        },
        {
          href: "/#why-us",
          label: "About Us",
          sectionId: "why-us",
          active: isHomeRoute && activeSection === "why-us",
        },
        {
          href: "/#services",
          label: "Services",
          sectionId: "services",
          active: isServicesRoute || (isHomeRoute && activeSection === "services"),
        },
        {
          href: isHomeRoute ? "/#projects" : "/projects/verdi-tower",
          label: "Projects",
          sectionId: isHomeRoute ? "projects" : undefined,
          active: isProjectsRoute || (isHomeRoute && activeSection === "projects"),
        },
        {
          href: "/#methodology",
          label: "Methodology",
          sectionId: "methodology",
          active: isHomeRoute && activeSection === "methodology",
        },
        {
          href: "/consultation",
          label: "Consultation",
          active: isConsultationRoute,
        },
      ];

  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F7F4ED]/95 backdrop-blur-md border-b border-[#003B38]/10 transition-all duration-300">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 h-[88px] flex items-center justify-between gap-4">
        {/* Official Logo */}
        <Link
          href="/"
          title={locale === "ar" ? "buildex الرئيسية" : "buildex Home"}
          className="py-1.5 group"
        >
          <BuildxLogo
            variant={isDark ? "light" : "dark"}
            className="transition-transform group-hover:scale-[1.02]"
          />
        </Link>

        {/* Center Navigation Links with ScrollSpy Active Underline */}
        <nav
          aria-label={locale === "ar" ? "القائمة الرئيسية" : "Main Navigation"}
          className="hidden xl:flex items-center gap-9 font-semibold text-[15px] text-[#003B38]"
        >
          {navLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.sectionId)}
              className={`relative py-2 transition-colors duration-200 ${item.active
                ? "text-[#B12600] font-bold"
                : "text-[#003B38]/80 hover:text-[#002422]"
                }`}
            >
              <span>{item.label}</span>
              <span
                className={`absolute bottom-0 inset-x-0 h-[2.5px] bg-[#FF4B1F] transition-all duration-300 origin-center ${item.active ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
                  }`}
              />
            </Link>
          ))}
        </nav>

        {/* Language Switcher, Search & Primary CTA */}
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="flex items-center text-xs font-bold font-latin text-[#003B38]/80 tracking-wider">
            <button
              type="button"
              onClick={() => setLocale("en")}
              className={`px-2 py-1 transition-colors cursor-pointer ${locale === "en"
                ? "text-[#FF4B1F] font-extrabold underline underline-offset-4"
                : "text-[#003B38]/70 hover:text-[#FF4B1F]"
                }`}
            >
              EN
            </button>
            <span className="text-[#003B38]/30">|</span>
            <button
              type="button"
              onClick={() => setLocale("ar")}
              className={`px-2 py-1 transition-colors cursor-pointer ${locale === "ar"
                ? "text-[#FF4B1F] font-extrabold underline underline-offset-4"
                : "text-[#003B38]/70 hover:text-[#FF4B1F]"
                }`}
            >
              العربية
            </button>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              locale === "ar"
                ? isDark
                  ? "تفعيل الوضع النهاري"
                  : "تفعيل الوضع الليلي"
                : isDark
                ? "Switch to Light Mode"
                : "Switch to Dark Mode"
            }
            title={
              locale === "ar"
                ? isDark
                  ? "الوضع النهاري"
                  : "الوضع الليلي"
                : isDark
                ? "Light Mode"
                : "Dark Mode"
            }
            className="flex items-center justify-center w-10 h-10 rounded-md border border-[#003B38]/20 hover:border-[#FF4B1F] hover:bg-black/5 text-[#003B38] transition-colors cursor-pointer"
          >
            {isDark ? <Sun className="w-5 h-5 text-[#FF4B1F]" /> : <Moon className="w-5 h-5" />}
          </button>

          <Link
            href="/consultation"
            className="hidden sm:inline-flex items-center justify-center gap-2 bg-[#FF4B1F] hover:bg-[#002422] text-white text-sm font-bold px-6 h-11 rounded-md border border-[#FF7A59]/40 hover:border-[#002422] shadow-md shadow-[#FF4B1F]/15 transition-all duration-200"
          >
            <span>{locale === "ar" ? "تواصل معنا" : "Contact Us"}</span>
            <ArrowIcon className="w-4 h-4" />
          </Link>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={locale === "ar" ? "فتح القائمة" : "Toggle Menu"}
            className="xl:hidden p-2 text-[#002422] hover:bg-black/5 cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-[#F7F4ED] border-t border-[#003B38]/10 px-6 py-5 space-y-3">
          <nav className="flex flex-col space-y-2">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.sectionId)}
                className={`py-2.5 px-3 text-sm font-bold border-s-2 transition-colors ${item.active
                  ? "border-[#FF4B1F] text-[#B12600] bg-white"
                  : "border-transparent text-[#002422] hover:bg-white/60"
                  }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/consultation"
            onClick={() => setMobileOpen(false)}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#FF4B1F] text-white text-sm font-bold py-3 rounded-md border border-[#FF7A59]/40"
          >
            <span>
              {locale === "ar" ? "احجز استشارة هندسية" : "Book Engineering Consultation"}
            </span>
            <ArrowIcon className="w-4 h-4" />
          </Link>
        </div>
      )}
    </header>
  );
}
