import React, { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import Driving from '../assets/driving/driving.webp'
gsap.registerPlugin(ScrollTrigger);

const DemandSection: React.FC = () => {
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Add scroll trigger for the text reveal and image expansion
      gsap.from('.js-demand-word span span', {
        y: '100%',
        duration: 0.8,
        stagger: 0.05,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.js-demand-heading',
          start: 'top 85%',
        }
      });

      gsap.from('.js-demand-image', {
        width: 0,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.js-demand-heading',
          start: 'top 85%',
        }
      });

      gsap.from('.js-demand-fade', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.js-demand-fade',
          start: 'top 90%',
        }
      });
    });

    return () => ctx.revert();
  }, []);

  const Word = ({ text }: { text: string }) => (
    <div className="inline mr-2 md:mr-3 lg:mr-4 js-demand-word overflow-hidden">
      <div className="relative inline-block">
        {text.split('').map((char, i) => (
          <span key={i} className="inline-flex flex-col relative h-full overflow-hidden">
            <span className="block relative w-full h-full">{char}</span>
          </span>
        ))}
      </div>
    </div>
  );

  return (
    <section className="w-full py-14 xl:py-22 bg-white">
      <div className=" px-4 md:px-7 w-full mx-auto">

        <div className="w-full flex justify-between items-start flex-col-reverse md:flex-row gap-x-3 md:gap-x-20 gap-y-12 md:gap-y-5">

          {/* Mobile Buttons */}
          <div className="flex flex-wrap gap-4 w-full md:hidden js-demand-fade">
            <a href="#" className="w-full group inline-flex shrink-0 justify-center gap-x-2 items-center relative leading-tight tracking-tightish capitalize font-sans-primary font-medium overflow-hidden border border-grey-900/10 cursor-pointer md:w-auto text-base px-6 py-3 rounded-3xl transition-all duration-300 hover:rounded-xl bg-white text-grey-900">
              <div className="relative overflow-hidden h-6 w-full flex justify-center">
                <div className="transition-transform duration-300 group-hover:-translate-y-full flex items-center justify-center gap-x-2 w-full">
                  <span>Our Story</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
                <div className="absolute top-0 left-0 w-full transition-transform duration-300 translate-y-full group-hover:translate-y-0 flex items-center justify-center gap-x-2">
                  <span>Our Story</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </a>
            <a href="#" className="w-full group inline-flex shrink-0 justify-center gap-x-2 items-center relative leading-tight tracking-tightish capitalize font-sans-primary font-medium overflow-hidden border border-transparent cursor-pointer md:w-auto text-base bg-transparent text-grey-900">
              <div className="relative overflow-hidden h-6 w-full flex justify-center">
                <div className="transition-transform duration-300 group-hover:-translate-y-full flex items-center justify-center gap-x-2 w-full">
                  <span>Our Services</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
                <div className="absolute top-0 left-0 w-full transition-transform duration-300 translate-y-full group-hover:translate-y-0 flex items-center justify-center gap-x-2">
                  <span>Our Services</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </a>
          </div>

          {/* Description Text */}
          <div className="w-full mb-1 md:mt-2 md:mb-0 max-w-sm xl:max-w-xl 3xl:max-w-2xl 4xl:max-w-3xl js-demand-fade">
            <div className="inline-flex flex-wrap text-balance relative text-left justify-start text-grey-900 text-lg/tight lg:text-xl/tight xl:text-2xl/none 4xl:text-3xl/none font-sans-primary font-medium tracking-tight">
              A global team of search-first content marketers engineering semantic relevancy & category signals for both the internet and people
            </div>
          </div>

          {/* Headline & Desktop Buttons */}
          <div className="w-full grid max-w-[24rem] md:max-w-[40rem] xl:max-w-3xl 2xl:max-w-[46rem] 3xl:max-w-[56rem] 4xl:max-w-5xl gap-y-6 md:gap-y-10 js-demand-heading">

            <h2 className="inline-flex flex-wrap text-balance relative flex flex-col text-left justify-start text-grey-900 text-[40px] md:text-5xl/none lg:text-6xl/none xl:text-[80px] 3xl:text-7.5xl/0.9 4xl:text-[100px] font-sans-primary font-medium tracking-tight leading-[0.9] lg:leading-[0.9]">
              <div className="flex flex-wrap relative text-left justify-start items-center">
                <Word text="Driving" />
                <Word text="Demand" />
                <Word text="&" />
                <Word text="Discovery" />
                <div className="inline shrink-0 flex bg-black/5 relative overflow-hidden mr-2 md:mr-0 js-demand-image border-[2px] border-white/50" style={{ borderRadius: '15%', width: '90px', height: '65px', marginLeft: '5px' }}>
                  <img
                    src={Driving}
                    className="w-full h-full object-cover object-center absolute inset-0 filter saturate-150"
                    alt="Inline visual"
                  />
                </div>
              </div>
            </h2>

            {/* Desktop Buttons */}
            <div className="flex-wrap gap-6 hidden md:flex js-demand-fade mt-4">
              <a href="#" className="group inline-flex shrink-0 justify-center gap-x-2 items-center relative leading-tight tracking-tightish capitalize font-sans-primary font-medium overflow-hidden border border-grey-900/10 cursor-pointer text-base px-7 py-3.5 rounded-full transition-all duration-300 hover:rounded-xl bg-white text-grey-900 hover:shadow-md">
                <div className="relative overflow-hidden h-6">
                  <div className="transition-transform duration-300 group-hover:-translate-y-full flex items-center justify-center gap-x-2">
                    <span>Our Story</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                  <div className="absolute top-0 left-0 w-full h-full transition-transform duration-300 translate-y-full group-hover:translate-y-0 flex items-center justify-center gap-x-2">
                    <span>Our Story</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </a>
              <a href="#" className="group inline-flex shrink-0 justify-center gap-x-2 items-center relative leading-tight tracking-tightish capitalize font-sans-primary font-medium overflow-hidden border border-transparent cursor-pointer text-base px-4 py-3.5 bg-transparent text-grey-900 hover:opacity-70 transition-opacity">
                <div className="relative overflow-hidden h-6">
                  <div className="transition-transform duration-300 group-hover:-translate-y-full flex items-center justify-center gap-x-2">
                    <span>Our Services</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                  <div className="absolute top-0 left-0 w-full h-full transition-transform duration-300 translate-y-full group-hover:translate-y-0 flex items-center justify-center gap-x-2">
                    <span>Our Services</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default DemandSection;
