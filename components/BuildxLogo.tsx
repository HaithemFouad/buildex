import React from "react";
import Image from "next/image";

interface BuildxLogoProps {
  variant?: "dark" | "light";
  className?: string;
}

export function BuildxWordmark({
  variant = "dark",
  className = "",
}: {
  variant?: "dark" | "light";
  className?: string;
}) {
  const isLight = variant === "light";
  return (
    <span
      dir="ltr"
      className={`font-latin font-extrabold tracking-tight inline-flex items-baseline ${className}`}
    >
      <span className={isLight ? "text-white" : "text-[#002422]"}>build</span>
      <span className="text-[#FF4B1F]">ex</span>
    </span>
  );
}

export function BuildxLogo({ variant = "dark", className = "" }: BuildxLogoProps) {
  const isLight = variant === "light";

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <div
        className={`relative shrink-0 overflow-hidden rounded-sm ${
          isLight ? "bg-[#F7F4ED] p-1.5" : "dark:bg-[#F7F4ED] dark:p-1"
        }`}
      >
        <Image
          src="/images/buildx-logo.png"
          alt="buildex logo"
          width={56}
          height={56}
          className="h-12 w-12 object-contain"
          priority
        />
      </div>
      <div className="flex flex-col leading-none">
        <BuildxWordmark variant={variant} className="text-2xl" />
        <span
          className={`font-latin text-[9px] font-semibold tracking-[0.2em] uppercase mt-1 ${
            isLight ? "text-[#74A5A1]" : "text-[#777C77]"
          }`}
        >
          ENGINEERING
        </span>
      </div>
    </div>
  );
}
