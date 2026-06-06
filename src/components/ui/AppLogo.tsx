"use client";

import Link from "next/link";
import Image from "next/image";

interface AppLogoProps {
  className?: string;
  showText?: boolean;
}

export default function AppLogo({ className = "", showText = true }: AppLogoProps) {
  return (
    <Link href="/" className={`flex items-center gap-3 group focus:outline-none ${className}`}>
      <div className="relative w-10 h-10 overflow-hidden rounded-xl border border-brand-primary/10 bg-white shadow-sm transition-all duration-300 group-hover:border-brand-primary/20 group-hover:scale-105">
        <Image
          src="/assets/images/app_logo.png"
          alt="Raheem Unani Clinic Logo"
          fill
          sizes="40px"
          priority
          className="object-contain p-1"
        />
      </div>
      {showText && (
        <div className="flex flex-col">
          <span className="font-serif text-[17px] font-bold leading-tight tracking-wide text-heading-color group-hover:text-brand-primary transition-colors duration-300">
            RAHEEM
          </span>
          <span className="font-sans text-[10px] uppercase tracking-[0.15em] font-semibold text-brand-secondary">
            Unani Clinic
          </span>
        </div>
      )}
    </Link>
  );
}
