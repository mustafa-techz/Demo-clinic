"use client";

import { motion } from "framer-motion";
import AppIcon from "../../components/ui/AppIcon";

interface Review {
  name: string;
  location: string;
  rating: number;
  date: string;
  content: string;
}

const REVIEWS: Review[] = [
  {
    name: "Mohammad Anas",
    location: "Mehdipatnam, Hyderabad",
    rating: 5,
    date: "2 weeks ago",
    content: "I had severe joint pain for over 2 years. After starting Dr. Khalid's herbal therapy, my pain reduced by 85% in just 1 month. Truly trusted Unani medicine!"
  },
  {
    name: "Syeda Fatima",
    location: "Tolichowki, Hyderabad",
    rating: 5,
    date: "1 month ago",
    content: "Dr. Khalid is extremely patient. I consulted him for my chronic skin rashes and eczema. His natural blood purifier syrups worked wonders. highly recommended!"
  },
  {
    name: "Abdul Rahman",
    location: "Banjara Hills, Hyderabad",
    rating: 5,
    date: "3 weeks ago",
    content: "Excellent treatments for gastric acidity and liver detox. The environment is clean, and the doctor explains everything based on traditional humors (Mizaj)."
  },
  {
    name: "Imran Khan",
    location: "Gachibowli, Hyderabad",
    rating: 5,
    date: "2 months ago",
    content: "My father's kidney stone of size 8mm got completely dissolved and passed naturally within 3 weeks of taking Unani medicine. Remarkable recovery."
  },
  {
    name: "Zainab Begum",
    location: "Secunderabad",
    rating: 5,
    date: "1 month ago",
    content: "Consulted for PCOD support. The herbal remedies and dietary tips provided by the doctor helped regulate my cycle naturally. Very grateful!"
  },
  {
    name: "Sameer Uddin",
    location: "Jubilee Hills, Hyderabad",
    rating: 5,
    date: "3 weeks ago",
    content: "Outstanding general health tonic. I feel much more active, my stamina has improved, and I sleep better. Unani medicine has no side effects."
  }
];

export default function ReviewsSection() {
  // Duplicate reviews to create the seamless infinite scroll track
  const duplicatedReviews = [...REVIEWS, ...REVIEWS];

  return (
    <section id="reviews" className="py-24 sm:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/5 border border-brand-primary/10">
            <AppIcon name="star" className="text-brand-primary fill-brand-primary" size={12} />
            <span className="text-[10px] font-bold uppercase tracking-wider text-brand-secondary">
              Patient Testimonials
            </span>
          </div>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-heading-color leading-tight">
            Loved & Trusted by Thousands
          </h2>
          <p className="text-sm sm:text-base text-body-text/80 leading-relaxed font-sans">
            Hear from our patients who have experienced life-changing recoveries using our natural Unani therapies.
          </p>
        </div>

      </div>

      {/* Infinite Scroll Container */}
      <div className="w-full relative overflow-hidden flex py-4">
        {/* Left and Right Fade overlays for premium visual depth */}
        <div className="absolute top-0 bottom-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        {/* Scroll Track */}
        <div className="flex gap-6 animate-infinite-scroll hover:[animation-play-state:paused] w-max select-none">
          {duplicatedReviews.map((review, idx) => (
            <div
              key={idx}
              className="w-[280px] sm:w-[360px] p-6 sm:p-8 rounded-2xl border border-brand-primary/5 bg-background-primary/45 shadow-sm shrink-0 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Google Icon & Stars */}
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5 text-[#F4B400]">
                    {Array.from({ length: review.rating }).map((_, sIdx) => (
                      <AppIcon key={sIdx} name="star" size={16} className="fill-[#F4B400]" />
                    ))}
                  </div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-brand-secondary flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
                    Google Review
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-body-text/90 leading-relaxed italic">
                  "{review.content}"
                </p>
              </div>

              {/* Reviewer Details */}
              <div className="mt-6 pt-4 border-t border-brand-primary/5 flex items-center justify-between">
                <div>
                  <h4 className="font-serif font-bold text-sm text-heading-color leading-tight">
                    {review.name}
                  </h4>
                  <p className="text-[10px] text-body-text/75 mt-0.5">{review.location}</p>
                </div>
                <span className="text-[10px] text-body-text/60">{review.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
