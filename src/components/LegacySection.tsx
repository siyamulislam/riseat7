import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

// Import local assets
import pioneersImg from '../assets/LegacySection/Pioneers.webp';
import awardWinningImg from '../assets/LegacySection/Award Winning.webp';
import speedImg from '../assets/LegacySection/speed.webp';

gsap.registerPlugin(ScrollTrigger);

const CARDS = [
  {
    id: 1,
    title: "Pioneers",
    description: "We’re dedicated to creating the industry narrative that others follow 3 years from now. We paved the path for creative SEO, multi-channel search with Digital PR, and Social Search and we will continue to do it.\n\nWe’re on a mission to be the first search-first agency to win a Cannes Lion disrupting the status quo.",
    image: pioneersImg,
    bgClass: "bg-black",
    textClass: "text-white",
    rotateClass: "rotate-[4deg]",
    zIndex: 30,
  },
  {
    id: 2,
    title: "Award Winning",
    description: "A roll top bath full of 79 awards. Voted The Drum's best agency outside of London. We are official judges for industry awards including Global Search Awards and Global Content Marketing Awards.",
    image: awardWinningImg,
    bgClass: "bg-mint",
    textClass: "text-grey-900",
    rotateClass: "rotate-[8deg]",
    zIndex: 20,
  },
  {
    id: 3,
    title: "Speed",
    description: "People ask us why we are called Rise at Seven? Ever heard the saying Early Bird catches the worm? Google is moving fast, but humans are moving faster. We chase consumers, not algorithms. We’ve created a service which takes ideas to result within 60 minutes.",
    image: speedImg,
    bgClass: "bg-white border border-grey-200/50",
    textClass: "text-grey-900",
    rotateClass: "rotate-[12deg]",
    zIndex: 10,
  }
];

const LegacySection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Desktop Card Throw Animation
      ScrollTrigger.matchMedia({
        '(pointer: fine)': () => {
          // Slice to leave the last card stationary in the center
          const items = gsap.utils.toArray('.js-legacy-card').slice(0, -1);

          gsap.to(items, {
            yPercent: -150,
            rotate: -50,
            stagger: 1,
            ease: 'power2.inOut',
            duration: 3,
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 30%',
              end: 'bottom -50%',
              scrub: 1, // Smooth scrub
            }
          });
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="w-full py-0 relative bg-white border-t border-grey-100/50">

      {/* MOBILE VIEW (Swiper) */}
      <div className="w-full py-10 lg:hidden overflow-hidden">
        <div className="flex justify-center mb-6 px-4 md:px-7">
          <h2 className="inline-flex flex-wrap text-balance relative text-center justify-center text-grey-900 text-3xl/none md:text-4xl/none font-sans-primary font-medium tracking-tight">
            Legacy In The Making
          </h2>
        </div>

        <div className="w-full relative px-4 md:px-7 [&_.swiper-pagination-progressbar]:top-auto! [&_.swiper-pagination-progressbar]:-bottom-2! [&_.swiper-pagination-progressbar]:h-1! [&_.swiper-pagination-progressbar]:bg-grey-200! [&_.swiper-pagination-progressbar-fill]:bg-grey-900! pb-4">
          <Swiper
            modules={[Pagination]}
            slidesPerView={1.05}
            spaceBetween={15}
            loop={true}
            breakpoints={{
              640: {
                slidesPerView: 1.55,
              },
            }}
            pagination={{
              type: 'progressbar',
            }}
            className="w-full overflow-visible!"
          >
            {CARDS.map((card) => (
              <SwiperSlide key={`mobile-${card.id}`} className="flex! h-auto!">
                <div className={`w-full h-full flex-col text-center rounded-2xl grid p-7 md:p-10 ${card.bgClass} shadow-xl`}>
                  <div className="flex flex-col items-center gap-y-6">
                    <div className="rounded-xl overflow-hidden w-full aspect-4/3 relative md:aspect-square md:w-64">
                      <img
                        src={card.image}
                        alt={card.title}
                        className="absolute inset-0 w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className="flex flex-col items-center gap-y-4">
                      <h2 className={`text-3xl/none md:text-5xl/none font-sans-primary font-medium tracking-tight ${card.textClass}`}>
                        {card.title}
                      </h2>
                      <div className="w-full">
                        {card.description.split('\n\n').map((paragraph, i) => (
                          <p key={i} className={`text-sm md:text-base font-sans-primary leading-normal text-pretty ${i === 0 ? 'mb-5' : 'mb-0'} ${card.textClass}`}>
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {/* DESKTOP VIEW (Sticky Throw Animation) */}
      <div
        ref={containerRef}
        className="w-full relative hidden lg:block"
        style={{ height: '300vh' }}
      >
        <div className="w-full h-screen sticky top-0 left-0 overflow-hidden flex flex-col items-center pt-24 pb-10">

          <div className="w-full flex justify-center z-50 mb-10">
            <h2 className="inline-flex flex-wrap text-balance relative text-center justify-center text-grey-900 text-3xl font-sans-primary font-medium tracking-tight">
              Legacy In The Making
            </h2>
          </div>

          <div className="relative w-full flex-1 mt-[-5vh]">
            {CARDS.map((card) => (
              <div
                key={`desktop-${card.id}`}
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
                style={{ zIndex: card.zIndex }}
              >
                <div className="js-legacy-card w-full max-w-xl xl:max-w-2xl 3xl:max-w-3xl pointer-events-auto px-4 lg:px-0">
                  <div className={`w-full ${card.rotateClass} transition-transform duration-1000`}>
                    <div className={`w-full flex flex-col items-center text-center rounded-[2.5rem] p-10 xl:p-14 aspect-square justify-center shadow-2xl ${card.bgClass}`}>

                    <div className="flex flex-col items-center gap-y-8 max-w-sm xl:max-w-md">

                      <div className="rounded-4xl overflow-hidden w-48 h-48 xl:w-56 xl:h-56 relative shadow-inner">
                        <img
                          src={card.image}
                          alt={card.title}
                          className="absolute inset-0 w-full h-full object-cover"
                          loading="lazy"
                        />
                      </div>

                      <div className="flex flex-col items-center gap-y-6">
                        <h2 className={`text-6xl/none xl:text-7xl/none font-sans-primary font-medium tracking-tight ${card.textClass}`}>
                          {card.title}
                        </h2>

                        <div className="w-full">
                          {card.description.split('\n\n').map((paragraph, i) => (
                            <p key={i} className={`text-base xl:text-lg font-sans-primary leading-relaxed text-pretty ${i === 0 ? 'mb-4' : ''} ${card.textClass}`}>
                              {paragraph}
                            </p>
                          ))}
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              </div>
            </div>
            ))}
          </div>

        </div>
      </div>

    </section>
  );
};

export default LegacySection;
