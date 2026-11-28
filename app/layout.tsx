import type { Metadata } from "next";
import { Alexandria, Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ConsultationProvider } from "@/components/ConsultationProvider";
import { LanguageProvider } from "@/components/LanguageProvider";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SplashLoader } from "@/components/SplashLoader";

const alexandria = Alexandria({
  variable: "--font-alexandria",
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "buildex | شركة رائدة في الهندسة والمقاولات والتطوير العقاري",
  description:
    "شريكك الموثوق في تنفيذ المشاريع الهندسية والعقارية بأعلى معايير الجودة العالمية، وتخطيط محكم يلبي تطلعات المستقبل.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      suppressHydrationWarning
      className={`${alexandria.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F7F4ED] dark:bg-[#071615] text-[#002422] dark:text-[#EEF2EC] selection:bg-[#FF4B1F] selection:text-white">
        <SplashLoader />
        <ThemeProvider>
          <LanguageProvider>
            <ConsultationProvider>
              <Header />
              <main className="flex-1 w-full">{children}</main>
              <Footer />
            </ConsultationProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
