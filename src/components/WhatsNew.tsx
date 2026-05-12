import React, { useLayoutEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

// Import local assets
import titleThumb from '../assets/WhatsNew/WhatsNew-title.webp';
import art1 from '../assets/WhatsNew/1.webp';
import art2 from '../assets/WhatsNew/2.webp';
import art3 from '../assets/WhatsNew/3.webp';
import authorCarrie from '../assets/WhatsNew/author/Carrie Rose.jpg';
import authorRay from '../assets/WhatsNew/author/Ray Saddiq.jpg';

gsap.registerPlugin(ScrollTrigger);

const ARTICLES = [
  {
    id: 1,
    tag: "News",
    image: art1,
    authorImage: authorCarrie,
    authorName: "Carrie Rose",
    readTime: "2 mins",
    title: "Ryan McNamara Is Now Rise at Seven's Global Operations Director",
    link: "/",
  },
  {
    id: 2,
    tag: "Food/Hospitality/Drink",
    image: art2,
    authorImage: authorRay,
    authorName: "Ray Saddiq",
    readTime: "2 mins",
    title: "Rise at Seven Appointed by Coneys to Drive Demand and Retail Growth for them in the Chocolate Confectionery Category",
    link: "/",
  },
  {
    id: 3,
    tag: "Food/Hospitality/Drink",
    image: art3,
    authorImage: authorCarrie,
    authorName: "Carrie Rose",
    readTime: "2 mins",
    title: "Rise at Seven Appointed by Langtins to drive demand and retail growth for Noomz",
    link: "/",
  }
];

const ArticleCard = ({ article }: { article: typeof ARTICLES[0] }) => {
  const containerRef = useRef<HTMLAnchorElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current || !cursorRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - 40; // Center cursor (80px width / 2)
    const y = e.clientY - rect.top - 40;
    
    gsap.to(cursorRef.current, {
      x,
      y,
      duration: 0.5,
      ease: "power3.out",
    });
  };

  const handleMouseEnter = (e: React.MouseEvent) => {
    if (!containerRef.current || !cursorRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - 40;
    const y = e.clientY - rect.top - 40;
    
    gsap.set(cursorRef.current, { x, y });
    gsap.to(cursorRef.current, {
      scale: 1,
      opacity: 1,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = () => {
    if (!cursorRef.current) return;
    gsap.to(cursorRef.current, {
      scale: 0,
      opacity: 0,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  return (
    <a 
      href={article.link} 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="w-full h-full flex flex-col items-start gap-y-5 group cursor-pointer relative"
    >
      <div className="w-full relative rounded-2xl overflow-hidden lg:rounded-3xl">
        <div className="w-full grid relative">
          
          {/* Tag Overlay */}
          <div className="col-start-1 row-start-1 z-30 p-4 flex items-start pointer-events-none">
            <div className="inline-flex items-center font-sans-primary font-medium tracking-tight leading-none rounded-full text-sm px-4 py-2 text-white bg-white/20 backdrop-blur-md border border-white/10 shadow-sm">
              {article.tag}
            </div>
          </div>

          {/* Base Sharp Image */}
          <div className="col-start-1 row-start-1 aspect-square relative z-10">
            <img 
              src={article.image} 
              alt={article.title} 
              className="h-full w-full object-cover absolute top-0 left-0" 
              loading="lazy" 
            />
          </div>

          {/* Hover Overlay with Blur (Bottom to Top sliding) */}
          <div className="col-start-1 row-start-1 z-20 w-full h-full bg-black/10 backdrop-blur-md absolute bottom-0 left-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out pointer-events-none"></div>

        </div>
      </div>

      {/* Article Meta */}
      <div className="flex flex-col items-start gap-y-3 mt-2 px-1">
        
        <div className="flex items-center gap-3">
          <div className="inline-flex items-center font-sans-primary font-medium rounded-full text-sm gap-x-2 px-3 py-1.5 text-grey-900 bg-grey-100">
            <div className="rounded-full overflow-hidden w-6 h-6 -ml-1.5 border border-white/20">
              <img src={article.authorImage} alt={article.authorName} className="w-full h-full object-cover" />
            </div>
            <div>{article.authorName}</div>
          </div>

          <div className="inline-flex items-center font-sans-primary font-medium rounded-full text-sm gap-x-1.5 px-3 py-1.5 text-grey-900 bg-grey-100">
            <svg className="w-4 h-4 opacity-70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
            <div>{article.readTime}</div>
          </div>
        </div>

        <h3 className="inline-flex flex-wrap text-balance relative text-left justify-start text-grey-900 text-2xl/tight xl:text-3xl/tight font-sans-primary font-medium tracking-tight group-hover:text-mint-dark transition-colors">
          {article.title}
        </h3>
        
      </div>

      {/* Hover Arrow Icon (Cursor Follower) */}
      <div 
        ref={cursorRef}
        className="absolute top-0 left-0 z-40 w-20 h-20 bg-mint rounded-full flex items-center justify-center opacity-0 scale-0 shadow-lg pointer-events-none"
      >
        <ArrowUpRight className="w-8 h-8 text-black" />
      </div>
    </a>
  );
};

const WhatsNew: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const root = containerRef.current;
      if (!root) return;

      const heading = root.querySelector<HTMLElement>('.js-heading-animate');
      const words = gsap.utils.toArray<HTMLElement>(
        root.querySelectorAll('.js-word span')
      );
      const imageWrapper = root.querySelector<HTMLElement>('.js-image-wrapper');
      const image = root.querySelector<HTMLElement>('.js-image');

      if (!heading || words.length === 0) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heading,
          start: 'top 85%',
        },
      });

      tl.fromTo(
        words,
        { yPercent: 100 },
        { yPercent: 0, stagger: 0.05, duration: 0.8, ease: 'power3.out' }
      );

      if (imageWrapper && image) {
        tl.fromTo(
          imageWrapper,
          { width: 0 },
          { width: '90px', duration: 1, ease: 'power3.inOut' },
          '-=0.6'
        );
        tl.fromTo(
          image,
          { scale: 1.5 },
          { scale: 1, duration: 1, ease: 'power3.inOut' },
          '-=1'
        );
      }
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="w-full pb-12 xl:pb-24 pt-20 bg-white">
      <div className="w-full">
        
        {/* Header Grid */}
        <div className="grid grid-cols-12 gap-y-7 gap-x-5 px-4 md:px-7 md:border-b md:border-grey-200 md:pb-5">
          
          {/* Title Area */}
          <div className="col-span-11 md:col-span-9 flex items-end">
            <h2 
              className="inline-flex flex-wrap text-balance relative flex-col text-left justify-start text-grey-900 text-6xl/none md:text-7xl/none lg:text-[110px]/none font-sans-primary font-medium tracking-tight js-heading-animate" 
              aria-label="What's New"
            >
              <div className="flex flex-wrap relative overflow-hidden text-left justify-start items-center pb-2">
                
                <div className="inline mr-2 js-word">
                  <div className="relative inline-block overflow-hidden">
                    <span className="inline-block">W</span>
                    <span className="inline-block">h</span>
                    <span className="inline-block">a</span>
                    <span className="inline-block">t</span>
                    <span className="inline-block">'</span>
                    <span className="inline-block">s</span>
                  </div>
                </div>

                <div className="inline shrink-0 flex relative overflow-hidden bg-black/5 mr-2 js-image-wrapper rounded-[15%] h-14 md:h-16 lg:h-24">
                  <div className="w-full h-full relative js-image min-w-[90px]">
                    <img 
                      src={titleThumb} 
                      alt="Thumbnail" 
                      className="w-full h-full object-cover object-center absolute inset-0" 
                    />
                  </div>
                </div>

                <div className="inline mr-2 js-word">
                  <div className="relative inline-block overflow-hidden">
                    <span className="inline-block">N</span>
                    <span className="inline-block">e</span>
                    <span className="inline-block">w</span>
                  </div>
                </div>

              </div>
            </h2>
          </div>

          {/* Desktop Button */}
          <div className="col-span-12 md:col-span-3 md:items-center md:justify-end hidden md:flex pb-4">
            <a href="/" className="group inline-flex shrink-0 justify-center gap-x-2 items-center relative text-base px-6 py-3 rounded-full transition-all border border-grey-200 hover:bg-grey-900 hover:text-white bg-white text-grey-900 overflow-hidden">
              <span className="relative z-10 font-sans-primary font-medium">Explore More Thoughts</span>
              <ArrowUpRight className="w-4 h-4 relative z-10 group-hover:rotate-45 transition-transform" />
            </a>
          </div>

        </div>

        {/* Carousel / Grid Area */}
        <div className="w-full lg:px-7 mt-8 overflow-hidden">
          
          <div className="w-full relative px-4 lg:px-0 [&_.swiper-pagination-progressbar]:!top-auto [&_.swiper-pagination-progressbar]:!-bottom-2 [&_.swiper-pagination-progressbar]:!h-1 [&_.swiper-pagination-progressbar]:!bg-grey-200 [&_.swiper-pagination-progressbar-fill]:!bg-grey-900 lg:[&_.swiper-pagination-progressbar]:!hidden pb-8">
            <Swiper
              modules={[Pagination]}
              slidesPerView={1.05}
              spaceBetween={20}
              loop={true}
              breakpoints={{
                768: {
                  slidesPerView: 2.1,
                  spaceBetween: 20,
                },
                1024: {
                  slidesPerView: 3,
                  spaceBetween: 20,
                }
              }}
              pagination={{
                type: 'progressbar',
              }}
              className="w-full !overflow-visible"
            >
              {ARTICLES.map((article) => (
                <SwiperSlide key={article.id} className="!flex !h-auto">
                  <ArticleCard article={article} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

        </div>

        {/* Mobile Button */}
        <div className="col-span-12 md:hidden px-4 mt-2">
          <a href="/" className="group flex w-full justify-center gap-x-2 items-center relative text-base px-6 py-4 rounded-full transition-all border border-grey-200 hover:bg-grey-900 hover:text-white bg-white text-grey-900 overflow-hidden">
            <span className="relative z-10 font-sans-primary font-medium">Explore More Thoughts</span>
            <ArrowUpRight className="w-4 h-4 relative z-10 group-hover:rotate-45 transition-transform" />
          </a>
        </div>

      </div>
    </section>
  );
};

export default WhatsNew;
