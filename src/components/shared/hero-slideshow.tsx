"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

const slides = [
  {
    src: "/images/photos/hero-devices.jpg",
    alt: "Connectivity and computing equipment supplied by MKARR TECH",
    label: "Starlink & Computer Sales",
  },
  {
    src: "/images/photos/it-support.jpg",
    alt: "MKARR TECH technician providing IT support",
    label: "IT Support & Consulting",
  },
  {
    src: "/images/photos/networking-cables.jpg",
    alt: "Structured network cabling installed by MKARR TECH",
    label: "Networking Solutions",
  },
  {
    src: "/images/photos/cybersecurity.jpg",
    alt: "Cybersecurity monitoring and protection",
    label: "Cybersecurity",
  },
  {
    src: "/images/photos/server-room.jpg",
    alt: "Server and infrastructure setup",
    label: "Server & Infrastructure",
  },
];

export function HeroSlideshow() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 4500);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative mx-auto aspect-square w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 shadow-xl">
      <AnimatePresence mode="sync">
        <motion.div
          key={slides[index].src}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          <Image
            src={slides[index].src}
            alt={slides[index].alt}
            fill
            priority={index === 0}
            className="object-cover"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/10 to-transparent" />
          <span className="absolute bottom-5 left-5 inline-flex items-center rounded-full border border-cyan/30 bg-navy/60 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan">
            {slides[index].label}
          </span>
        </motion.div>
      </AnimatePresence>

      <div className="absolute right-5 top-5 flex gap-1.5">
        {slides.map((slide, i) => (
          <span
            key={slide.src}
            className={`h-1.5 rounded-full transition-all ${
              i === index ? "w-6 bg-cyan" : "w-1.5 bg-white/30"
            }`}
            aria-hidden="true"
          />
        ))}
      </div>
    </div>
  );
}
