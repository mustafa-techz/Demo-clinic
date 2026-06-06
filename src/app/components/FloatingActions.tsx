"use client";

import { motion } from "framer-motion";
import AppIcon from "../../components/ui/AppIcon";

export default function FloatingActions() {
  const whatsAppLink = "https://wa.me/919030417500?text=Hello%20Raheem%20Unani%20Clinic%2C%20I%20would%20like%20to%20inquire%20about%20your%20treatments.";
  const phoneLink = "tel:+919030417500";

  const handleBookClick = () => {
    const element = document.getElementById("appointment");
    if (element) {
      const offset = element.offsetTop - 80;
      window.scrollTo({
        top: offset,
        behavior: "smooth"
      });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring" as const,
        stiffness: 260,
        damping: 20,
        delay: 1.5
      }
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="fixed bottom-6 right-6 z-40 flex flex-col gap-3 bottom-fab-space"
    >
      {/* WhatsApp Button */}
      <motion.a
        href={whatsAppLink}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="relative flex items-center justify-center w-12 h-12 rounded-full bg-[#25D366] text-white shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
        aria-label="Chat on WhatsApp"
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366]/30 animate-ping opacity-75" />
        <AppIcon name="whatsapp" size={24} />
      </motion.a>

      {/* Call Button */}
      <motion.a
        href={phoneLink}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="flex items-center justify-center w-12 h-12 rounded-full bg-brand-primary text-white shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
        aria-label="Call Clinic"
      >
        <AppIcon name="phone" size={22} />
      </motion.a>

      {/* Book Appointment Button */}
      <motion.button
        onClick={handleBookClick}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="flex items-center justify-center w-12 h-12 rounded-full bg-brand-accent text-white shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
        aria-label="Book Appointment"
      >
        <AppIcon name="calendar" size={22} />
      </motion.button>
    </motion.div>
  );
}
