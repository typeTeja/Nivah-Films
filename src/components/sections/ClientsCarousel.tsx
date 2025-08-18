"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";

const clientLogos = [
  "/images/Cmr.png",
  "/images/akshara.png",
  "/images/Kapilgroup.png",
  "/images/p&g.png",
  "/images/suvarnabhumi.png",
  "/images/swethafoods.png",
];

export default function ClientCarousel() {
  const visibleSlides = 3;
  const [currentIndex, setCurrentIndex] = useState(visibleSlides); // start after prepended clones
  const [isTransitioning, setIsTransitioning] = useState(true);
  const transitionRef = useRef<HTMLDivElement>(null);

  // Clone slides: [lastN, ...original, firstN]
  const extendedSlides = [
    ...clientLogos.slice(-visibleSlides),
    ...clientLogos,
    ...clientLogos.slice(0, visibleSlides),
  ];

  const handleTransitionEnd = () => {
    setIsTransitioning(false);

    if (currentIndex >= clientLogos.length + visibleSlides) {
      // jumped past the end → reset
      setCurrentIndex(visibleSlides);
    } else if (currentIndex < visibleSlides) {
      // jumped before the start → reset
      setCurrentIndex(clientLogos.length + visibleSlides - 1);
    }

    setTimeout(() => setIsTransitioning(true), 20); // re-enable transition
  };

  const prevSlide = () => setCurrentIndex((prev) => prev - 1);
  const nextSlide = () => setCurrentIndex((prev) => prev + 1);

  useEffect(() => {
    const interval = setInterval(nextSlide, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full max-w-5xl mx-auto flex items-center ">
      {/* Left arrow */}
      <button
        onClick={prevSlide}
        className="absolute left-0 z-10 p-2 rounded-full shadow bg-white text-black "
      >
        <FontAwesomeIcon icon={faChevronLeft} />
      </button>

      {/* Slides */}
      <div className="flex overflow-hidden w-full">
        <div
          ref={transitionRef}
          className="flex"
          style={{
            transform: `translateX(-${
              (currentIndex * 100) / visibleSlides
            }%)`,
            transition: isTransitioning ? "transform 0.5s ease-in-out" : "none",
            width: `${(extendedSlides.length * 100) / visibleSlides}%`,
          }}
          onTransitionEnd={handleTransitionEnd}
        >
          {extendedSlides.map((logo, idx) => (
            <div
              key={idx}
              className="flex-shrink-0 w-1/3 p-4 flex items-center justify-center"
            >
              <Image
                src={logo}
                alt={`Client ${idx + 1}`}
                width={200}
                height={120}
                className="object-contain "
              />
            </div>
          ))}
        </div>
      </div>

      {/* Right arrow */}
      <button
        onClick={nextSlide}
        className="absolute right-0 z-10 p-2 rounded-full shadow  bg-white text-black"
      >
        <FontAwesomeIcon icon={faChevronRight} />
      </button>
    </div>
  );
}
