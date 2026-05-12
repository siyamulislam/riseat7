import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CallToAction: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const trigger = containerRef.current;
      const heading = headingRef.current;
      if (!trigger || !heading) return;

      const headingWidth = heading.offsetWidth;
      const windowWidth = window.innerWidth;
      const windowHeight = window.innerHeight;

      // Desktop animation only
      ScrollTrigger.matchMedia({
        '(pointer: fine)': () => {
          const yStart = 150;
          const yEnd = 400;
          const charyStart = -60;

          // Set initial X and Y (starts far right)
          gsap.set(heading, {
            y: yStart,
            x: headingWidth - windowWidth + windowWidth * 0.5,
          });

          // Horizontal scroll animation
          gsap.to(heading, {
            x: () => -(headingWidth - window.innerWidth + 1000),
            y: yEnd,
            ease: 'none',
            scrollTrigger: {
              trigger: trigger,
              start: 'top 70%',
              end: () => '+=' + (headingWidth - windowWidth + windowHeight * 0.35),
              scrub: 1, // Smooth scrub
            },
          });

          // Character drop animation
          const chars = gsap.utils.toArray('.js-cta-char');
          
          gsap.set(chars, {
            yPercent: charyStart,
            rotate: 10
          });

          gsap.to(chars, {
            yPercent: 0,
            rotate: 0,
            ease: 'back.inOut(4)',
            stagger: 0.35,
            duration: 2.5,
            scrollTrigger: {
              trigger: trigger,
              start: 'top 77%',
              end: () => '+=' + (headingWidth - windowWidth + 200),
              scrub: 1,
            },
          });
        }
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  const text = "Ready to Rise at Seven?";

  return (
    <section 
      ref={containerRef} 
      className="w-full bg-white overflow-hidden hidden lg:block border-t border-grey-200/50 relative z-10"
    >
      <div className="flex h-screen">
        <div 
          ref={headingRef}
          className="shrink-0 flex items-center text-[16vw] 4xl:text-[14vw] font-sans-primary font-medium tracking-tight leading-tight text-grey-900 whitespace-nowrap"
          aria-label="Ready to Rise at Seven?"
        >
          {text.split('').map((char, index) => (
            <div 
              key={index} 
              className={`js-cta-char relative inline-block ${char === ' ' ? 'w-[4vw]' : ''}`}
            >
              {char}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
