import React, { useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Import local assets
import chasingImg from '../assets/ChasingConsumers/Chasing Consumers.webp';
import algorithmsImg from '../assets/ChasingConsumers/Not Algorithms.webp';

gsap.registerPlugin(ScrollTrigger);

const ITEMS = [
  {
    text: "Chasing Consumers",
    image: chasingImg
  },
  {
    text: "Not Algorithms",
    image: algorithmsImg
  }
];

// Combine items for a longer track to ensure seamlessness
const TRACK_ITEMS = [...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS];

const ChasingConsumers: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Seamless Horizontal Loop
      const marquee = marqueeRef.current;
      if (marquee) {
        // Virtually imperceptible constant motion - ultra slow
        gsap.to(marquee, {
          x: "-50%",
          duration: 150, // Ultra slow pace
          ease: "none",
          repeat: -1
        });
      }

      // 2. Scroll Parallax Offset
      const container = scrollContainerRef.current;
      if (container) {
        ScrollTrigger.matchMedia({
          '(pointer: fine)': () => {
            gsap.to(container, {
              xPercent: -20,
              ease: "none",
              scrollTrigger: {
                trigger: container,
                start: 'top 100%',
                end: 'bottom -100%',
                scrub: 1.5,
              }
            });
          },
          '(pointer: coarse)': () => {
            gsap.set(container, {
              xPercent: 0
            });
          }
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="w-full py-0 bg-white overflow-hidden border-b border-grey-200/50">
      <a
        href="/"
        className="w-full relative block overflow-hidden group cursor-none"
        onMouseEnter={(e) => {
          setIsHovering(true);
          const rect = e.currentTarget.getBoundingClientRect();
          gsap.set('.brief-cursor', {
            x: e.clientX - rect.left - 100,
            y: e.clientY - rect.top - 25,
          });
        }}
        onMouseLeave={() => {
          setIsHovering(false);
        }}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          gsap.to('.brief-cursor', {
            x: e.clientX - rect.left - 100,
            y: e.clientY - rect.top - 25,
            duration: 0.5,
            ease: "power2.out"
          });
        }}
      >
        <div
          ref={scrollContainerRef}
          className="w-[180vw] flex relative z-0 lg:ml-[-40vw] will-change-transform"
        >
          {/* Marquee Track */}
          <div ref={marqueeRef} className="flex items-center whitespace-nowrap will-change-transform">

            {/* The list is duplicated in the map to ensure the loop is seamless */}
            {[...TRACK_ITEMS, ...TRACK_ITEMS].map((item, index) => (
              <div key={index} className="shrink-0 flex items-center gap-x-6 px-4 lg:gap-x-12 lg:px-8">
                <h2 className="inline-flex flex-wrap text-balance relative text-left justify-start text-grey-900 text-7xl/none md:text-8xl/none lg:text-9xl/none xl:text-[160px]/[0.85] font-sans-primary font-medium tracking-tighter lg:pb-5">
                  {item.text}
                </h2>

                <div className="shrink-0 rounded-2xl overflow-hidden w-[20vw] md:w-[15vw] lg:rounded-3xl lg:w-[12vw]">
                  <div className="relative overflow-hidden w-full" style={{ paddingTop: '100%' }}>
                    <picture className="absolute top-0 left-0 w-full h-full">
                      <img
                        src={item.image}
                        alt={item.text}
                        className="w-full h-full object-cover filter contrast-[1.1] saturate-[1.1]"
                        loading="lazy"
                      />
                    </picture>
                  </div>
                </div>
              </div>
            ))}

          </div>
        </div>

        {/* Tracking Mouse Overlay */}
        <div className={`brief-cursor absolute top-0 left-0 z-50 pointer-events-none hidden lg:flex transition-opacity duration-300 ${isHovering ? 'opacity-100' : 'opacity-0'}`}>
          <div className={`bg-mint text-grey-900 font-medium px-8 py-4 rounded-full text-xl shadow-xl whitespace-nowrap transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] flex items-center gap-x-2 ${isHovering ? 'scale-100' : 'scale-0'}`}>
            <span>Send Us Your Brief</span>
            <ArrowUpRight className="w-5 h-5 stroke-2" />
          </div>
        </div>
      </a>
    </section>
  );
};

export default ChasingConsumers;
