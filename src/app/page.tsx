import Header from "../components/Header";
import Footer from "../components/Footer";
import ScrollProgress from "./components/ScrollProgress";
import FloatingActions from "./components/FloatingActions";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import TreatmentsSection from "./components/TreatmentsSection";
import WhyChooseSection from "./components/WhyChooseSection";
import ProductsSection from "./components/ProductsSection";
import ReviewsSection from "./components/ReviewsSection";
import GallerySection from "./components/GallerySection";
import AppointmentSection from "./components/AppointmentSection";
import ContactSection from "./components/ContactSection";

export default function Home() {
  return (
    <>
      {/* Scroll Progress Top Bar */}
      <ScrollProgress />

      {/* Sticky Navigation Header */}
      <Header />

      {/* Page Content Shell */}
      <main className="flex-grow">
        {/* Hero Section & Trust Bar */}
        <HeroSection />

        {/* Meet the Doctor / About Section */}
        <AboutSection />

        {/* Services & Treatments */}
        <TreatmentsSection />

        {/* Value Pillars */}
        <WhyChooseSection />

        {/* Featured Apothecary Products */}
        <ProductsSection />

        {/* Google Reviews Carousel */}
        <ReviewsSection />

        {/* Clinic Gallery Grid & Lightbox */}
        <GallerySection />

        {/* Booking glass-card Form */}
        <AppointmentSection />

        {/* Map & Addresses Contact Section */}
        <ContactSection />
      </main>

      {/* Footer Details */}
      <Footer />

      {/* Floating Call/WhatsApp/Booking Fab Actions */}
      <FloatingActions />
    </>
  );
}
