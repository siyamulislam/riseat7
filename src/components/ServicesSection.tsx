import React, { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';

// Import local assets
import digitalPrImg from '../assets/service/Digital PR.webp';
import socialContentImg from '../assets/service/Organic Social & Content.webp';
import searchGrowthImg from '../assets/service/Search & Growth Strategy.webp';
import contentExpImg from '../assets/service/Content Experience.webp';
import dataInsightsImg from '../assets/service/Data & Insights.webp';
import onsiteSeoImg from '../assets/service/Onsite SEO.webp';
import serviceTitleImg from '../assets/service/service-title.webp';

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    title: 'Digital PR',
    url: '/',
    image: digitalPrImg
  },
  {
    title: 'Organic Social & Content',
    url: '/',
    image: socialContentImg
  },
  {
    title: 'Search & Growth Strategy',
    url: '/',
    image: searchGrowthImg
  },
  {
    title: 'Content Experience',
    url: '/',
    image: contentExpImg
  },
  {
    title: 'Data & Insights',
    url: '/',
    image: dataInsightsImg
  },
  {
    title: 'Onsite SEO',
    url: '/',
    image: onsiteSeoImg
  }
];

const ServicesSection: React.FC = () => {
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Add scroll trigger for the text reveal and image expansion
      gsap.from('.js-services-word span span', {
        y: '100%',
        duration: 0.8,
        stagger: 0.05,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.js-services-heading',
          start: 'top 85%',
        }
      });

      gsap.from('.js-services-image', {
        width: 0,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.js-services-heading',
          start: 'top 85%',
        }
      });
    });

    return () => ctx.revert();
  }, []);



  return (
    <section className="w-full pb-12 xl:pb-24 bg-white">
      <div className="w-full px-4 md:px-7  mx-auto">

        <div className="grid grid-cols-12 overflow-hidden lg:pt-5 gap-y-3 md:gap-y-7 gap-x-3 md:gap-x-5">

          {/* Header Row */}
          <div className="col-span-12">
            <div className="grid grid-cols-12 md:border-b md:border-grey-200 md:pb-5 gap-y-3 md:gap-y-7 gap-x-3 md:gap-x-5">

              <div className="col-span-11 md:col-span-9 flex items-end">
                <h2 className="inline-flex flex-wrap text-balance relative flex-col text-left justify-start text-grey-900 text-[14vw] md:text-6xl/none lg:text-7xl/none 2xl:text-8xl/0.9 4xl:text-8.5xl/0.9 font-sans-primary font-medium tracking-tight js-services-heading">
                  <div className="flex flex-wrap relative text-left justify-start items-center">
                    <Word text="Our" />
                    <div className="inline shrink-0 bg-black/5 relative overflow-hidden mr-2 md:mr-0 js-services-image border-2 border-white/50 w-[15vw] h-[10vw] md:w-22.5 md:h-16.25" style={{ borderRadius: '15%', marginLeft: '5px' }}>
                      <img
                        src={serviceTitleImg}
                        className="w-full h-full object-cover object-center absolute inset-0 filter saturate-150"
                        alt="Our Services visual"
                      />
                    </div>
                    <Word text="Services" />
                  </div>
                </h2>
              </div>

              <div className="col-span-12 md:col-span-3 md:items-center md:justify-end hidden md:flex">
                <a href="#" className="group inline-flex shrink-0 justify-center gap-x-2 items-center relative leading-tight tracking-tights capitalize font-sans-primary font-bold overflow-hidden border border-grey-900/10 cursor-pointer text-base px-8 py-4 rounded-[100px] transition-all duration-500 ease-in-out hover:rounded-xl bg-[#EFEEEC] text-grey-900 shadow-sm hover:shadow-md">
                  <div className="relative overflow-hidden h-6 flex justify-center w-full">
                    <div className="transition-transform duration-500 ease-in-out group-hover:-translate-y-full flex items-center justify-center gap-x-2">
                      <span>View All Services</span>
                      <ArrowUpRight className="w-5 h-5" />
                    </div>
                    <div className="absolute top-0 left-0 w-full h-full transition-transform duration-500 ease-in-out translate-y-full group-hover:translate-y-0 flex items-center justify-center gap-x-2">
                      <span>View All Services</span>
                      <ArrowUpRight className="w-5 h-5" />
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Services Grid */}
          <div className="col-span-12 grid grid-cols-12 gap-x-10 md:gap-x-4">
            {SERVICES.map((service, index) => (
              <div key={index} className="col-span-12 md:col-span-6 mb-0 md:mb-6">
                <div className="group relative border-b border-black/10 md:border-b md:border-grey-200 rounded-none  hover:border-transparent transition-colors duration-500 bg-white">

                  <a href={service.url} className="grid grid-cols-1 relative z-10 cursor-pointer overflow-hidden rounded-none md:rounded-4xl">

                    <div className="col-start-1 row-start-1 relative z-20 py-6 lg:py-10 px-4 lg:px-8 flex items-center gap-4 text-grey-900 transition-colors duration-500 group-hover:text-white">

                      {/* Mobile Thumbnail */}
                      <div className="inline-flex relative w-12 h-12 rounded-lg overflow-hidden md:w-16 md:h-16 lg:hidden">
                        <img src={service.image} className="w-full h-full object-cover" alt={service.title} />
                      </div>

                      {/* Text and Arrow */}
                      <div className="lg:-translate-x-8 transition-transform duration-500">
                        <div className="relative flex items-center">
                          <div className="absolute left-0 opacity-0 -translate-x-full translate-y-full -rotate-45 transition-all duration-500 group-hover:opacity-100 group-hover:rotate-0 group-hover:translate-x-0 group-hover:translate-y-0 hidden lg:block">
                            <ArrowUpRight className="w-8 h-8 lg:w-10 lg:h-10" strokeWidth={1.5} />
                          </div>
                          <div className="text-3xl md:text-4xl lg:text-4   xl 3xl:text-6xl font-sans-primary font-medium tracking-tight transition-transform duration-500 group-hover:translate-x-0 lg:group-hover:translate-x-14">
                            {service.title}
                          </div>
                        </div>
                      </div>

                    </div>

                    {/* Hover Background Mask */}
                    <div className="col-start-1 row-start-1 relative rounded-4xl overflow-hidden z-10 transition-opacity duration-500 bg-black opacity-0 group-hover:opacity-100 hidden lg:block">
                      <div className="w-full h-full opacity-60 transition-transform duration-700 group-hover:scale-105">
                        <img src={service.image} className="w-full h-full object-cover object-center absolute inset-0" alt={service.title} />
                      </div>
                    </div>
                  </a>

                </div>
              </div>
            ))}
          </div>

          {/* Mobile View All Services Button */}
          <div className="col-span-12 md:hidden mt-6">
            <a href="#" className="w-full group inline-flex shrink-0 justify-center gap-x-2 items-center relative leading-tight tracking-tightish capitalize font-sans-primary font-bold overflow-hidden border border-grey-900/10 cursor-pointer text-base px-6 py-4 rounded-[100px] transition-all duration-500 ease-in-out hover:rounded-xl bg-white text-grey-900 shadow-sm">
              <div className="relative overflow-hidden h-6 w-full flex justify-center">
                <div className="transition-transform duration-500 ease-in-out group-hover:-translate-y-full flex items-center justify-center gap-x-2">
                  <span>View All Services</span>
                  <ArrowUpRight className="w-5 h-5" />
                </div>
                <div className="absolute top-0 left-0 w-full h-full transition-transform duration-500 ease-in-out translate-y-full group-hover:translate-y-0 flex items-center justify-center gap-x-2">
                  <span>View All Services</span>
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ServicesSection;


type WordProps = {
  text: string;
};

const Word = ({ text }: WordProps) => (
  <div className="inline-block mr-1 md:mr-3 lg:mr-4 js-services-word overflow-hidden py-[0.1em] my-[-0.1em]">
    <div className="relative inline-block">
      {text.split("").map((char, i) => (
        <span
          key={i}
          className="inline-flex flex-col relative overflow-hidden h-[1.2em] mb-[-0.2em]"
        >
          <span className="block relative">{char}</span>
        </span>
      ))}
    </div>
  </div>
);
