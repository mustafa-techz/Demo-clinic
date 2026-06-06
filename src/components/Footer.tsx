"use client";

import Link from "next/link";
import AppLogo from "./ui/AppLogo";
import AppIcon from "./ui/AppIcon";

const QUICK_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Treatments", href: "#treatments" },
  { label: "Products", href: "#products" },
  { label: "Reviews", href: "#reviews" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" }
];

const TREATMENTS_LINKS = [
  { label: "Joint Pain Treatment", href: "#treatments" },
  { label: "Kidney Disorders", href: "#treatments" },
  { label: "Skin Problems", href: "#treatments" },
  { label: "Digestive Issues", href: "#treatments" },
  { label: "Diabetes Support", href: "#treatments" }
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (href: string) => {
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

  return (
    <footer className="bg-background-secondary border-t border-brand-primary/5 text-body-text/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <AppLogo />
            <p className="text-sm leading-relaxed text-body-text/75 mt-2">
              Trusted Unani & Islamic Medicine Treatment in Hyderabad. Guided by ancient wisdom, focused on modern outcomes.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="p-2.5 rounded-full bg-white border border-brand-primary/5 text-brand-secondary hover:text-brand-primary hover:scale-105 shadow-sm transition-all duration-300">
                <AppIcon name="phone" size={16} />
              </a>
              <a href="https://wa.me/919030417500" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full bg-white border border-brand-primary/5 text-brand-secondary hover:text-brand-primary hover:scale-105 shadow-sm transition-all duration-300">
                <AppIcon name="whatsapp" size={16} />
              </a>
              <a href="#" className="p-2.5 rounded-full bg-white border border-brand-primary/5 text-brand-secondary hover:text-brand-primary hover:scale-105 shadow-sm transition-all duration-300">
                <AppIcon name="star" size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif font-bold text-heading-color text-base mb-4 tracking-wide uppercase text-xs">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleLinkClick(link.href)}
                    className="text-sm hover:text-brand-primary transition-colors duration-200 cursor-pointer block text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Treatments List */}
          <div>
            <h3 className="font-serif font-bold text-heading-color text-base mb-4 tracking-wide uppercase text-xs">
              Key Treatments
            </h3>
            <ul className="space-y-2.5">
              {TREATMENTS_LINKS.map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleLinkClick(link.href)}
                    className="text-sm hover:text-brand-primary transition-colors duration-200 cursor-pointer block text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="font-serif font-bold text-heading-color text-base mb-4 tracking-wide uppercase text-xs">
              Contact Clinic
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <AppIcon name="mapPin" className="text-brand-primary mt-0.5 shrink-0" size={18} />
                <span>Toli Chowki, Hyderabad, Telangana, India</span>
              </li>
              <li className="flex items-center gap-3">
                <AppIcon name="phone" className="text-brand-primary shrink-0" size={18} />
                <a href="tel:+919030417500" className="hover:text-brand-primary transition-colors">+91 90304 17500</a>
              </li>
              <li className="flex items-center gap-3">
                <AppIcon name="clock" className="text-brand-primary shrink-0" size={18} />
                <span>Open 24 Hours</span>
              </li>
              <li className="flex items-center gap-3">
                <AppIcon name="star" className="text-brand-primary shrink-0" size={18} />
                <span>Google Rating: 4.7 ⭐</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="border-t border-brand-primary/5 mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <p>
            &copy; {currentYear} Raheem Unani Clinic. All rights reserved.
          </p>
          <p className="flex items-center gap-1 font-semibold text-heading-color">
            <span>Developed By:</span>
            <span className="text-brand-primary hover:text-brand-secondary transition-colors cursor-pointer">
              ManiTechZ Solutions
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
