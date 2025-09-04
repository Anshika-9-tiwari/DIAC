'use client';

import { useRef, useEffect, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const logos = [
  { src: '/image.png', alt: 'image' },
  { src: '/image_1.png', alt: 'image_1' },
  { src: '/image_2.png', alt: 'image_2' },
  { src: '/image_3.png', alt: 'image_3' },
  { src: '/image_4.png', alt: 'image_4' },
  { src: '/image_5.png', alt: 'image_5' },
  { src: '/image_6.png', alt: 'image_6' },
  { src: '/image_7.png', alt: 'image_7' },
  { src: '/image_8.png', alt: 'image_8' },
  { src: '/image_9.png', alt: 'image_9' },
  { src: '/image_10.png', alt: 'image_10' },
  { src: '/image_11.png', alt: 'image_11' },
  { src: '/image_12.png', alt: 'image_12' },
  { src: '/image_13.png', alt: 'image_13' },
  { src: '/image_14.png', alt: 'image_14' },
  { src: '/image_15.png', alt: 'image_15' },
  { src: '/image_16.png', alt: 'image_16' },
  { src: '/image_17.png', alt: 'image_17' },
];

// Triple duplication for smoother loop effect
const rail = [...logos, ...logos, ...logos];

export default function CustomersSection() {
  const railRef = useRef<HTMLDivElement>(null);
  const [isAutoScrolling, setIsAutoScrolling] = useState(true);
  const resumeTimeout = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const container = railRef.current;
    if (!container || !isAutoScrolling) return;

    const scroll = () => {
      container.scrollBy({ left: 1, behavior: 'smooth' });

      if (container.scrollLeft >= container.scrollWidth / 1.5) {
        container.scrollLeft = container.scrollWidth / 3;
      }
    };

    const interval = setInterval(scroll, 15);
    return () => clearInterval(interval);
  }, [isAutoScrolling]);

  const restartAutoScroll = () => {
    if (resumeTimeout.current) clearTimeout(resumeTimeout.current);
    resumeTimeout.current = setTimeout(() => {
      setIsAutoScrolling(true);
    }, 3000);
  };

  const nudge = (dir: 'left' | 'right') => {
    setIsAutoScrolling(false);
    railRef.current?.scrollBy({
      left: dir === 'left' ? -200 : 200,
      behavior: 'smooth',
    });
    restartAutoScroll();
  };

  useEffect(() => {
    const container = railRef.current;
    if (container) {
      container.scrollLeft = container.scrollWidth / 3;
    }
  }, []);

  return (
    <section className="py-20 bg-white text-center relative overflow-x-hidden shadow-sm">
      {/* Heading */}
      <div className="mb-15">
        <span className="text-sm font-medium tracking-wide text-[#801717] uppercase">
          Trusted By Leading Brands
        </span>
        <h2 className="text-4xl md:text-5xl font-bold text-[#262e54] mt-6">
          Our Top <span className="text-[#801717]">Collaborator </span>
        </h2>
        <div className="w-34 h-1 bg-gradient-to-r from-[#801717] to-[#262e54] mx-auto mt-4 rounded-full"></div>
      </div>

      {/* Carousel Container */}
      <div className="relative overflow-hidden">
        {/* Left Button */}
        <button
          onClick={() => nudge('left')}
          className="btn btn-circle bg-[#262e54] hover:bg-[#801717] text-white border-none absolute left-4 top-1/2 -translate-y-1/2 z-10 shadow-md"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Right Button */}
        <button
          onClick={() => nudge('right')}
          className="btn btn-circle bg-[#262e54] hover:bg-[#801717] text-white border-none absolute right-4 top-1/2 -translate-y-1/2 z-10 shadow-md"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Scrollable Logo Rail */}
        <div
          ref={railRef}
          className="flex gap-16 px-12 overflow-x-hidden scroll-smooth scrollbar-hide"
          onWheel={(e) => {
            if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
              e.preventDefault();
              railRef.current?.scrollBy({ left: e.deltaY });
            }
          }}
        >
          {rail.map(({ src, alt }, idx) => (
            <div
              key={`${alt}-${idx}`}
              className="shrink-0 flex items-center justify-center w-48 h-28 relative bg-white rounded-xl shadow-sm hover:shadow-lg transition-transform duration-300 hover:scale-105"
            >
              <Image
                src={src}
                alt={alt}
                fill
                className="object-contain p-2"
                priority
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
