import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AGENCY_LOGOS } from './AgencyLogos';

gsap.registerPlugin(ScrollTrigger);

const AgencySlider: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax shift on scroll for fine pointers (mouse)
      ScrollTrigger.matchMedia({
        '(pointer: fine)': () => {
          gsap.to(containerRef.current, {
            xPercent: -5,
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 100%',
              end: 'bottom -100%',
              scrub: true,
            }
          });
        },
        '(pointer: coarse)': () => {
          gsap.set(containerRef.current, {
            xPercent: 0
          });
        }
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="w-full pt-6 xl:pt-12 bg-white overflow-hidden pb-12">
      <div className="w-full px-4 md:px-7">
        <div className="grid grid-cols-1 md:grid-cols-20 w-full gap-y-4 md:gap-y-2 relative">

          <div className="col-span-1 md:col-span-4 lg:col-span-3 xl:col-span-2 flex items-center z-10 bg-white md:bg-transparent">
            <h2 className="inline-flex flex-wrap text-balance relative text-left justify-start text-grey-900 text-xs md:text-sm/tight font-sans-primary font-medium tracking-tight sm:max-w-32">
              The agency behind ...
            </h2>
          </div>

          <div className="relative w-full col-span-1 md:col-span-16 lg:col-span-17 xl:col-span-18">
            <div className="w-full relative overflow-hidden z-0">
              <div ref={containerRef} className="flex relative z-0 w-[150vw] md:w-[120vw]">
                {/* Marquee Container */}
                <div className="flex animate-marquee whitespace-nowrap will-change-transform items-center">
                  {/* Duplicate content twice for seamless loop */}
                  {[...Array(2)].map((_, groupIndex) => (
                    <div key={groupIndex} className="flex shrink-0 items-center">
                      {AGENCY_LOGOS.map((logo, index) => (
                        <div key={`${groupIndex}-${index}`} className="w-[180px] md:w-[270px] shrink-0 px-4 py-2 md:py-5 flex items-center justify-center">
                          <div className="relative flex items-center justify-center h-[44px] w-full">
                            {logo.type === 'svg' ? (
                              <svg
                                className="w-full h-full object-contain fill-current text-grey-900  transition-opacity duration-300"
                                viewBox={logo.viewBox}
                                xmlns="http://www.w3.org/2000/svg"
                                style={logo.viewBox === '0 0 1024 297' ? { transform: 'scale(1.2)' } : undefined}
                              >
                                {logo.paths?.map((d, i) => (
                                  <path key={i} d={d} />
                                ))}
                              </svg>
                            ) : (
                              <img
                                src={(logo as any).src}
                                alt={`Client Logo ${index}`}
                                className="w-full h-full object-contain absolute inset-0 opacity-70 hover:opacity-100 transition-opacity duration-300"
                                loading="lazy"
                              />
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Edge Blurs for seamless fading effect */}
            <div className="absolute inset-y-0 left-0 w-8 md:w-24 bg-gradient-to-r from-white to-transparent pointer-events-none z-10 hidden md:block"></div>
            <div className="absolute inset-y-0 right-0 w-8 md:w-24 bg-gradient-to-l from-white to-transparent pointer-events-none z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AgencySlider;
