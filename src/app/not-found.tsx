"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import AppIcon from "../components/ui/AppIcon";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background-primary flex flex-col items-center justify-center p-6 text-center select-none relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-brand-primary/5 blur-[100px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 100 }}
        className="max-w-md w-full glass-card p-10 rounded-3xl space-y-6 relative z-10"
      >
        <div className="mx-auto w-16 h-16 rounded-full bg-brand-primary/10 text-brand-primary flex items-center justify-center">
          <AppIcon name="stethoscope" size={30} />
        </div>

        <div className="space-y-2">
          <h1 className="font-serif font-bold text-4xl text-heading-color">404</h1>
          <h2 className="font-serif font-semibold text-lg text-heading-color">Page Not Found</h2>
          <p className="text-xs text-body-text/80 leading-relaxed font-sans">
            The page you are looking for does not exist or has been moved. Let's return you to our wellness portal.
          </p>
        </div>

        <Link
          href="/"
          className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-brand-primary hover:bg-brand-secondary text-white text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-sm"
        >
          <AppIcon name="chevronLeft" size={14} />
          Return to Home
        </Link>
      </motion.div>
    </div>
  );
}
