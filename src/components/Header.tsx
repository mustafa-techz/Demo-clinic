"use client";

import { useState, useEffect } from "react";
import AppLogo from "./ui/AppLogo";
import AppIcon from "./ui/AppIcon";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const MENU_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Treatments", href: "#treatments" },
  { label: "Products", href: "#products" },
  { label: "Reviews", href: "#reviews" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" }
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Simple active section detection
      const scrollPosition = window.scrollY + 200;
      for (const item of MENU_ITEMS) {
        const id = item.href.substring(1);
        const element = document.getElementById(id);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const id = href.substring(1);
    const element = document.getElementById(id);
    if (element) {
      const offset = element.offsetTop - 80;
      window.scrollTo({
        top: offset,
        behavior: "smooth"
      });
    }
  };

  const whatsAppLink = "https://wa.me/919030417500?text=Hello%20Raheem%20Unani%20Clinic%2C%20I%20would%20like%20to%20inquire%20about%20your%20treatments.";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "py-3 glass-panel shadow-sm border-b border-brand-primary/5"
          : "py-5 bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <AppLogo />

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {MENU_ITEMS.map((item) => {
              const id = item.href.substring(1);
              const isActive = activeSection === id;
              return (
                <button
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className={`relative px-4 py-2 text-sm font-medium tracking-wide transition-colors duration-300 focus:outline-none cursor-pointer ${
                    isActive ? "text-brand-primary font-semibold" : "text-body-text/80 hover:text-brand-primary"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute bottom-0 left-4 right-4 h-0.5 bg-brand-primary rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={whatsAppLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider text-brand-primary hover:text-white border border-brand-primary/20 hover:border-brand-primary bg-transparent hover:bg-brand-primary transition-all duration-300 shadow-sm"
            >
              <AppIcon name="whatsapp" size={16} />
              WhatsApp
            </a>
            <button
              onClick={() => handleNavClick("#appointment")}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-brand-primary hover:bg-brand-secondary transition-all duration-300 shadow-md hover:shadow-lg shadow-brand-primary/10"
            >
              <AppIcon name="calendar" size={16} />
              Book Appointment
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-brand-primary hover:bg-brand-primary/5 focus:outline-none"
              aria-label="Toggle menu"
            >
              <AppIcon name={mobileMenuOpen ? "x" : "menu"} size={24} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden border-t border-brand-primary/5 bg-card-bg/95 backdrop-blur-lg"
          >
            <div className="px-4 pt-3 pb-6 space-y-2">
              {MENU_ITEMS.map((item) => {
                const id = item.href.substring(1);
                const isActive = activeSection === id;
                return (
                  <button
                    key={item.href}
                    onClick={() => handleNavClick(item.href)}
                    className={`block w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-all duration-200 ${
                      isActive
                        ? "bg-brand-primary/10 text-brand-primary font-semibold"
                        : "text-body-text hover:bg-brand-primary/5 hover:text-brand-primary"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <div className="pt-4 grid grid-cols-2 gap-3">
                <a
                  href={whatsAppLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-brand-primary/20 text-brand-primary font-semibold text-sm transition-colors duration-200"
                >
                  <AppIcon name="whatsapp" size={18} />
                  WhatsApp
                </a>
                <button
                  onClick={() => handleNavClick("#appointment")}
                  className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-brand-primary text-white font-semibold text-sm shadow-md"
                >
                  <AppIcon name="calendar" size={18} />
                  Book
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
