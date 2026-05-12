import React, { useState, useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Search, TrendingUp } from 'lucide-react';

// Import local assets
import sixtImg from '../assets/FeaturedWork/sixt-1.webp';
import dojoImg from '../assets/FeaturedWork/dojo-go-product-shot-1.webp';
import magnetImg from '../assets/FeaturedWork/magnet.webp';
import esimImg from '../assets/FeaturedWork/eSIM-Europe-p1-what-is-eSIM-2-1.webp';
import jdSportsImg from '../assets/FeaturedWork/maxresdefault_2025-10-22-141838_nmnu.webp';
import parkdeanEasterImg from '../assets/FeaturedWork/easter-breaks.webp';
import pookyLongImg from '../assets/FeaturedWork/Pooky-Rechargable-Doorstop-Cordless-100-Straight-Empire-Pendant-Silk-Ikat-Shade-in-Black-and-Cream-Atlas-44-Single-chukka-Cordless-95-scaled-1-1.webp';
import parkdeanImg from '../assets/FeaturedWork/parkdean.webp';
import revolutionImg from '../assets/FeaturedWork/Regulation beauty.webp';
import parkdean2Img from '../assets/FeaturedWork/parkdean2.webp';
import pookyImg from '../assets/FeaturedWork/pooky.webp';

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    id: 8366,
    title: 'SIXT',
    years: '[2023-2025]',
    color: '#cb7b3a',
    image: sixtImg,
    tag: 'Car rental',
    description: 'An extra 3m clicks regionally through SEO',
    url: '/'
  },
  {
    id: 7670,
    title: 'Dojo - B2B',
    years: '[2021-2025]',
    color: '#fdd8c4',
    image: dojoImg,
    tag: 'Card Machines',
    description: 'A B2B success story for Dojo card machines',
    url: '/'
  },
  {
    id: 19708,
    title: 'Magnet Trade - B2B',
    years: '[2023-2024]',
    color: '#d8c4fd',
    image: magnetImg,
    tag: 'Trade',
    description: 'A full service SEO success story 170%+ increase',
    url: '/'
  },
  {
    id: 16982,
    title: 'Leading E Sim brand globally',
    years: '[2023-2025]',
    color: '#cb7b3a',
    image: esimImg,
    tag: 'Esims',
    description: 'Increasing brand and non brand visibility UK/ES',
    url: '/'
  },
  {
    id: 17067,
    title: 'JD Sports',
    years: '[2025]',
    color: '#3a8ccb',
    image: jdSportsImg,
    tag: 'Trainers',
    description: '65% up YoY in clicks for JDSports FR, IT, ES',
    url: '/'
  },
  {
    id: 8221,
    title: 'Parkdean Resorts',
    years: '[2019-2025]',
    color: '#d2b59d',
    image: parkdeanEasterImg,
    tag: 'Easter Breaks',
    description: 'Dominating Google and AI search',
    url: '/'
  },
  {
    id: 301,
    title: 'Pooky',
    years: '[2025]',
    color: '#39b0bd',
    image: pookyLongImg,
    tag: 'Rechargeable Lights',
    description: 'Driving demand for Pooky Rechargeable Lights',
    url: '/'
  },
  {
    id: 11781,
    title: 'Parkdean Resorts',
    years: '[2019-2025]',
    color: '#d29dd0',
    image: parkdeanImg,
    tag: 'UK holidays',
    description: 'Social search and multi channel content to #1',
    url: '/'
  },
  {
    id: 27,
    title: 'Revolution Beauty',
    years: '[2022-2025]',
    color: '#fecacc',
    image: revolutionImg,
    tag: 'Beauty Dupes',
    description: 'Building the UK\'s leading beauty dupe brand',
    url: '/'
  },
  {
    id: 297,
    title: 'Lloyds Pharmacy',
    years: '[2022-23]',
    color: '#60dcfb',
    image: pookyImg,
    tag: 'STI tests',
    description: 'Driving category leadership for STI tests',
    url: '/'
  },
  {
    id: 8004,
    title: 'PrettyLittleThing',
    years: '[2021-2023]',
    color: '#fecacc',
    image: parkdean2Img,
    tag: 'Outfits',
    description: 'Driving discovery for everything "outfits" for PLT',
    url: '/'
  }
];

const FeaturedWork: React.FC = () => {
  const [activeId, setActiveId] = useState<number | null>(null);
  const [hovering, setHovering] = useState<boolean>(false);

  const triggerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLDivElement>(null);
  const headingsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = triggerRef.current;
    const images = imagesRef.current;
    const headingsContainer = headingsRef.current;
    const panel = panelRef.current;

    if (!root || !images || !headingsContainer || !panel) return;

    const ctx = gsap.context(() => {
      const projectElements = gsap.utils.toArray<HTMLElement>(
        root.querySelectorAll('.js-image-card')
      );
      projectElements.forEach((el, i: number) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 50%',
          end: 'bottom 50%',
          onToggle: (self) => {
            if (self.isActive) {
              setActiveId(PROJECTS[i].id);
            }
          },
        });
      });

      /**
       * Desktop (lg+): pin + scrub in one ScrollTrigger — avoids CSS sticky vs document scroll.
       * Below lg: no pin/scrub — cards stack with normal page scroll (fixes iOS / trackpad conflicts).
       */
      ScrollTrigger.matchMedia({
        '(min-width: 1024px)': () => {
          const scrollSpan = () => {
            const vh = panel.offsetHeight;
            const ih = images.offsetHeight;
            const scrollDistance = ih - vh + vh * 0.5;
            return Math.max(0, scrollDistance - vh);
          };

          gsap
            .timeline({
              scrollTrigger: {
                trigger: panel,
                start: 'top top',
                end: () => `+=${scrollSpan()}`,
                pin: true,
                pinSpacing: true,
                scrub: 1,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              },
            })
            .to(
              images,
              {
                y: () => -(images.offsetHeight - panel.offsetHeight),
                ease: 'none',
              },
              0
            )
            .fromTo(
              headingsContainer,
              {
                y: () => panel.offsetHeight / 2,
              },
              {
                y: () =>
                  -(headingsContainer.offsetHeight - panel.offsetHeight / 2),
                ease: 'none',
              },
              0
            );
        },
      });
    }, root);

    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section className="w-full pb-12 xl:pb-24 bg-white">
      <div className="w-full px-4 md:px-7  mx-auto">

        <div
          ref={triggerRef}
          className="w-full relative flex overflow-visible js-trigger-40"
        >
          {/* From lg: GSAP pin + scrub; narrower viewports use normal stacked scroll only. */}
          <div
            ref={panelRef}
            className="w-full py-4 md:py-6 lg:py-8 lg:h-screen lg:max-h-screen"
          >
            <div className="w-full h-full overflow-hidden bg-grey-900 rounded-4xl md:rounded-[2.5rem] grid grid-cols-12 px-5 lg:pl-8 lg:pr-8 xl:pl-10 xl:pr-10 relative">

              {/* Left Column: Headings */}
              <div className="relative col-span-12 hidden lg:flex lg:col-span-6 lg:h-screen">
                <div className="flex flex-col items-start relative z-10 h-full w-full">

                  <h2 className="absolute top-24 left-0 uppercase text-[10px] font-bold tracking-[0.2em] text-white opacity-40">
                    Featured Work
                  </h2>

                  <div className="relative w-full h-full overflow-hidden pr-5 lg:inline-block">
                    {/* Top and Bottom gradient fades for the scrolling text list */}
                    <div className="absolute top-0 left-0 w-full h-1/4 z-20 pointer-events-none bg-linear-to-b from-grey-900"></div>
                    <div className="absolute bottom-0 left-0 w-full h-1/4 z-20 pointer-events-none bg-linear-to-t from-grey-900"></div>

                    <div ref={headingsRef} className="flex flex-col gap-y-4 relative z-10 js-headings-40">
                      {PROJECTS.map((project) => (
                        <div key={`heading-${project.id}`} className="relative js-heading-40 py-2">
                          <a
                            href={project.url}
                            className={`flex items-start gap-x-3 transition-all duration-500 ${hovering && activeId === project.id ? 'translate-x-4' : ''} ${activeId === project.id ? 'opacity-100' : 'opacity-20'}`}
                            onMouseEnter={() => {
                              setHovering(true);
                              setActiveId(project.id);
                            }}
                            onMouseLeave={() => {
                              setHovering(false);
                            }}
                          >
                            <div
                              className="inline-flex flex-wrap text-balance relative text-left justify-start text-white text-6xl/none xl:text-7xl/0.8 3xl:text-8xl/0.8 4xl:text-9xl/0.8 font-sans-primary font-medium tracking-tighter transition-colors duration-300"
                            >
                              {project.title}
                            </div>
                            <div className="text-white text-xs font-bold mt-2 opacity-60">
                              {project.years}
                            </div>
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>

              {/* Right Column: Images */}
              <div
                ref={imagesRef}
                className="col-span-12 grid pt-7 pb-20 lg:col-span-6 lg:col-start-7 3xl:col-span-5 3xl:col-start-8 4xl:col-span-5 4xl:col-start-8 js-images-40"
              >

                <div className="mb-5 lg:hidden">
                  <h2 className="inline-flex flex-wrap text-balance relative text-left justify-start text-white text-md/tight font-sans-primary font-medium tracking-tight">
                    Featured Work
                  </h2>
                </div>

                {PROJECTS.map((project) => (
                  <a
                    key={`image-${project.id}`}
                    href={project.url}
                    className={`grid group rounded-2xl overflow-hidden mb-5 lg:rounded-2xl lg:mb-7 circle-mask-container relative js-image-card ${hovering && activeId === project.id ? 'is-active' : ''}`}
                    onMouseEnter={(e) => {
                      setHovering(true);
                      setActiveId(project.id);

                      // Set initial position instantly
                      const rect = e.currentTarget.getBoundingClientRect();
                      gsap.set(`.mint-cursor-${project.id}`, {
                        x: e.clientX - rect.left - 40,
                        y: e.clientY - rect.top - 40
                      });
                    }}
                    onMouseLeave={() => {
                      setHovering(false);
                      setActiveId(null);
                    }}
                    onMouseMove={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      gsap.to(`.mint-cursor-${project.id}`, {
                        x: e.clientX - rect.left - 40,
                        y: e.clientY - rect.top - 40,
                        duration: 0.4,
                        ease: "power3.out"
                      });
                    }}
                  >

                    <div className="col-start-1 row-start-1 transition-transform duration-700 pointer-fine:group-hover:scale-105 relative z-0">
                      <div className="relative overflow-hidden w-full" style={{ paddingTop: '75%' }}>
                        <picture className="absolute top-0 left-0 w-full h-full">
                          <img
                            src={project.image}
                            alt={project.title}
                            className="transition-opacity w-full h-full object-cover"
                            loading="lazy"
                          />
                        </picture>
                      </div>
                    </div>

                    <div className="col-start-1 row-start-1 p-3 z-30 flex justify-end items-start lg:items-end lg:p-5 pointer-events-none">
                      <div className="shrink-0 inline-flex items-center rounded-full tracking-tight font-medium leading-none text-white bg-white/20 backdrop-blur-md text-sm gap-x-3 py-2.5 px-3.5 lg:text-base">
                        <Search className="w-4 h-4" />
                        <div>{project.tag}</div>
                        <TrendingUp className="w-4 h-4" />
                      </div>
                    </div>

                    <div className="col-start-1 row-start-1 p-3 z-30 relative flex justify-start items-end lg:hidden lg:p-5 pointer-events-none">
                      <div className="grid gap-y-1 relative z-20">
                        <div className="text-white text-xs font-medium mt-2">
                          {project.years}
                        </div>
                        <div className="inline-flex flex-wrap text-balance relative text-left justify-start text-white text-3xl/none lg:text-5xl/none xl:text-6xl/none 3xl:text-7xl/0.9 font-sans-primary font-medium tracking-tight">
                          {project.title}
                        </div>
                      </div>
                      <div className="absolute w-full bottom-0 left-0 h-32 bg-linear-to-t from-black z-10 opacity-70"></div>
                    </div>

                    {/* Circular Mask Hover Reveal */}
                    <div
                      className="absolute inset-0 z-40 p-3 transition-all lg:p-5 circle-mask flex flex-col items-start justify-between pointer-events-none"
                      style={{ backgroundColor: project.color, color: '#111212' }}
                    >
                      <div className="inline-flex flex-wrap text-balance relative text-left justify-start text-current text-3xl/none lg:text-4xl/none xl:text-5xl/none 3xl:text-6xl/none font-sans-primary font-medium tracking-tight">
                        {project.description}
                      </div>

                      {/* Moving Mint Arrow Icon */}
                      <div className={`mint-cursor-${project.id} absolute top-0 left-0 z-50 pointer-events-none`}>
                        <div
                          className={`w-20 h-20 bg-mint rounded-full flex items-center justify-center transition-transform duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${hovering && activeId === project.id ? 'scale-100' : 'scale-0'}`}
                        >
                          <ArrowUpRight className="w-8 h-8 text-grey-900" strokeWidth={2} />
                        </div>
                      </div>

                      <div className="w-full flex items-end justify-between relative z-10">
                        <div className="w-8 lg:w-24"></div>
                        <div className="shrink-0 inline-flex items-center rounded-full tracking-tight font-medium leading-none text-current bg-white/15 backdrop-blur-md text-sm gap-x-3 py-2.5 px-3.5 lg:text-base border border-black/10">
                          <Search className="w-4 h-4 text-current" />
                          <div className="text-current font-semibold">{project.tag}</div>
                          <TrendingUp className="w-4 h-4 text-current" />
                        </div>
                      </div>
                    </div>

                  </a>
                ))}
              </div>

            </div>
          </div>
        </div>

        {/* Explore Our Work Button */}
        <div className="flex justify-center mt-3 lg:mt-7">
          <a href="#" className="group w-full md:w-auto inline-flex shrink-0 justify-center gap-x-2 items-center relative leading-tight tracking-tightish capitalize font-sans-primary font-medium overflow-hidden border border-grey-900/10 cursor-pointer text-base px-10 py-5 rounded-[100px] transition-all duration-500 ease-in-out hover:rounded-xl bg-white text-grey-900 ">
            <div className="relative overflow-hidden h-5 flex justify-center w-full">
              <div className="transition-transform duration-500 ease-in-out group-hover:-translate-y-full flex items-center justify-center gap-x-2">
                <span>Explore Our Work</span>
                <ArrowUpRight className="w-5 h-5" />
              </div>
              <div className="absolute top-0 left-0 w-full h-full transition-transform duration-500 ease-in-out translate-y-full group-hover:translate-y-0 flex items-center justify-center gap-x-2">
                <span>Explore Our Work</span>
                <ArrowUpRight className="w-5 h-5" />
              </div>
            </div>
          </a>
        </div>

      </div>
    </section>
  );
};

export default FeaturedWork;
