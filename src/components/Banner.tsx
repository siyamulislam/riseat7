import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';

// Import local hero images
import h1 from '../assets/hero/center-text/1.jpeg';
import h2 from '../assets/hero/center-text/2.webp';
import h3 from '../assets/hero/center-text/3.webp';
import h4 from '../assets/hero/center-text/4.jpeg';
import h5 from '../assets/hero/center-text/5.jpeg';

import award1 from '../assets/hero/global-search-awards.webp';
import award2 from '../assets/hero/Mask-group.webp';
import award3 from '../assets/hero/UKSocial-Media-Awards-White.webp';
import award4 from '../assets/hero/UK-Content-Awards-White.webp';

// Platform Logos
import pAmazon from '../assets/hero/PlatformLogos/amazon.webp';
import pChatGPT from '../assets/hero/PlatformLogos/chat-gpt.webp';
import pGemini from '../assets/hero/PlatformLogos/gemini.webp';
import pGiphy from '../assets/hero/PlatformLogos/giphy.webp';
import pPinterest from '../assets/hero/PlatformLogos/pinterest.webp';
import pReddit from '../assets/hero/PlatformLogos/reddit.webp';
import pTikTok from '../assets/hero/PlatformLogos/tiktok.webp';
import pYouTube from '../assets/hero/PlatformLogos/youtube.webp';

const platformLogos = [
  { src: pAmazon, alt: 'Amazon' },
  { src: pChatGPT, alt: 'ChatGPT' },
  { src: pGemini, alt: 'Gemini' },
  { src: pTikTok, alt: 'TikTok' },
  { src: pYouTube, alt: 'YouTube' },
  { src: pPinterest, alt: 'Pinterest' },
  { src: pGiphy, alt: 'Giphy' },
  { src: pReddit, alt: 'Reddit' },
];

const heroImages = [h1, h2, h3, h4, h5];

function pickRandomHeroUrl(): string {
  return heroImages[Math.floor(Math.random() * heroImages.length)];
}

/** Rise at Seven hero inset: fixed square thumbnail (see .js-image-wrapper on prod) */


const Word = ({ text }: { text: string }) => (
  <div className="inline-block mr-2 md:mr-3 lg:mr-4 js-banner-word overflow-hidden py-[0.1em] -my-[0.1em]">
    <div className="relative inline-block">
      {text.split('').map((char, i) => (
        <span key={i} className="inline-flex flex-col relative overflow-hidden h-[1.2em] -mb-[0.2em]">
          <span className="block relative">{char}</span>
        </span>
      ))}
    </div>
  </div>
);

const Banner: React.FC = () => {
  /** Same asset for blurred hero and headline inset — one random choice per mount. */
  const [heroImg] = useState<string>(() => pickRandomHeroUrl());

  const bannerRef = useRef<HTMLElement>(null);
  const maskRef = useRef<SVGRectElement>(null);
  const ellipseRef = useRef<SVGEllipseElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const root = bannerRef.current;
      const thumb = root?.querySelector<HTMLElement>('.js-banner-headline-thumb');
      const thumbImg = root?.querySelector<HTMLElement>('.js-banner-headline-thumb-img');

      const tl = gsap.timeline({ delay: 0.5 });

      // Initial Reveal Animation
      tl.to(ellipseRef.current, {
        attr: { rx: 2700, ry: 2150 },
        duration: 1.45,
        ease: 'power3.out',
      });

      tl.from(
        '.js-banner-word span span',
        {
          y: '100%',
          duration: 1,
          stagger: {
            amount: 0.55,
            from: 'start',
          },
          ease: 'power2.out',
        },
        '-=0.92'
      );

      // Hero inset: smooth square open + gentle image settle (no harsh power3 snaps)
      if (thumb && thumbImg) {
        tl.from(
          thumb,
          { 
            width: 0,
            duration: 1.2,
            ease: 'power2.inOut',
          },
          '-=0.72'
        );
        tl.fromTo(
          thumbImg,
          { scale: 1.28 },
          {
            scale: 1,
            duration: 1.25,
            ease: 'sine.out',
          },
          '-=1.1'
        );
      }

      tl.from(
        '.js-banner-fade-up',
        {
          y: 16,
          opacity: 0,
          duration: 1,
          stagger: {
            amount: 0.35,
            from: 'start',
          },
          ease: 'sine.out',
        },
        '-=0.72'
      );
    }, bannerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={bannerRef} className="relative w-full h-svh p-2 pt-[48px] md:pt-[54px] flex flex-col bg-white">
      {/* Entrance Reveal Mask */}
      <div className="fixed inset-0 w-screen h-svh z-[100] pointer-events-none">
        <svg width="100%" height="100%" viewBox="0 0 1920 1080" preserveAspectRatio="none" className="block w-screen h-svh">
          <defs>
            <mask id="circle-reveal-mask">
              <rect width="100%" height="100%" fill="white" />
              <ellipse
                ref={ellipseRef}
                className="js-reveal-ellipse"
                cx="960"
                cy="2000"
                rx="0"
                ry="0"
                fill="black"
              />
            </mask>
          </defs>
          <rect
            ref={maskRef}
            width="100%"
            height="100%"
            fill="var(--mint)"
            mask="url(#circle-reveal-mask)"
            className="js-enter-mask"
          />
        </svg>
      </div>

      <div className="w-full h-full relative overflow-hidden rounded-3xl group">
        {/* Background Image Container */}
        <div className="w-full h-full absolute inset-0 bg-grey-900 rounded-3xl scale-105 transition-transform duration-[10s] group-hover:scale-100">
          <div className="relative w-full h-full overflow-hidden blur-sm lg:blur-md">
            <img
              src={heroImg}
              className="w-full h-full object-cover absolute inset-0 opacity-60"
              alt="Background"
            />
          </div>
          <div className="absolute inset-0 bg-grey-700/5 z-10" />
        </div>

        {/* Content */}
        <div className="relative z-20 flex flex-col items-center justify-center h-full w-full pt-54 pb-12">

          {/* Top Awards Section */}
          <div className="flex flex-col items-center justify-center mb-6 md:mb-10 js-banner-fade-up">
            <div className="uppercase text-[10px] md:text-xs font-medium leading-tight tracking-wider text-balance text-center mb-3 md:mb-4 text-white max-w-52">
              #1 Most recommended content marketing agency
            </div>
            <div className="flex items-center gap-x-2 md:gap-x-4">
              <svg viewBox="0 0 28 38" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-4 md:w-6 fill-current text-white">
                <path d="M25.826 36.2423C24.1628 35.2302 22.3284 34.9354 20.4357 34.7259C19.6852 34.6204 18.9236 34.4691 18.193 34.2705C17.3545 34.0474 16.5347 33.7576 15.7419 33.4062L16.4438 31.9431C17.2169 30.332 16.5375 28.3991 14.9263 27.6261L14.0759 29.3985C13.5361 30.5234 13.7046 31.805 14.4037 32.7394C13.3196 32.1373 12.3026 31.4146 11.3802 30.5845L12.6328 29.1752C13.8199 27.8396 13.6998 25.7945 12.364 24.6072L11.0579 26.0765C10.0602 27.199 9.98609 28.8225 10.7806 30.0168C10.6575 29.8939 10.5358 29.7692 10.4166 29.6422C9.49052 28.6654 8.6932 27.5814 8.02681 26.4223L9.41226 25.5441C10.9217 24.5875 11.3698 22.5885 10.4131 21.0791L8.75281 22.1315C7.7684 22.7554 7.23555 23.8229 7.24942 24.9087C6.7712 23.8595 6.39118 22.7641 6.11088 21.6429L7.61991 21.1998C9.33444 20.6962 10.3162 18.8982 9.81266 17.1835L7.92644 17.7374C6.85358 18.0523 6.06774 18.8744 5.75319 19.8655C5.57825 18.727 5.50281 17.5732 5.52904 16.4239L7.2633 16.4128C9.05024 16.4013 10.4897 14.9435 10.4782 13.1565L8.5124 13.1691C7.23035 13.1773 6.12736 13.93 5.61055 15.0146C5.73 13.7312 5.98818 12.4645 6.37211 11.2376L8.06062 11.7101C9.78144 12.1916 11.5669 11.1871 12.0486 9.46623L10.1554 8.93641C8.90673 8.58696 7.62424 9.02009 6.83038 9.94142C7.30904 8.72939 7.91213 7.56635 8.62664 6.47593L10.1355 7.40528C11.6568 8.34265 13.6501 7.86898 14.5873 6.3476L12.9135 5.31658C11.788 4.62331 10.4045 4.70222 9.38126 5.40589C9.87033 4.76053 10.4008 4.14639 10.9692 3.56888C11.3054 3.84679 11.7648 3.98423 12.2801 3.86023C12.6898 3.7616 13.1 3.57083 13.4724 3.24067C15.26 1.65751 15.26 0.0708753 15.26 0.0708753C13.0683 -0.225683 11.698 0.452629 10.855 1.28334C10.1931 1.93542 10.3013 2.86694 10.8194 3.42667C10.0988 4.13143 9.44456 4.88605 8.85752 5.68142C9.29 4.30204 8.75303 2.75334 7.46577 1.96057L5.792 0.929551C4.85463 2.45093 5.3283 4.44425 6.84968 5.3814L8.39642 6.33437C7.60321 7.51085 6.94961 8.76602 6.43887 10.0721C6.32463 8.76906 5.42108 7.61187 4.087 7.23857L2.19384 6.70876C1.71237 8.42958 2.71694 10.215 4.43776 10.6967L6.05409 11.1491C5.63353 12.4429 5.34824 13.7772 5.2004 15.1264C4.69182 13.9916 3.54916 13.2042 2.22571 13.2127L0.259922 13.2252C0.271412 15.0122 1.72927 16.4516 3.51621 16.4401L5.10068 16.4299C5.03933 17.8386 5.12691 19.2542 5.36667 20.6479C4.57671 19.6171 3.20665 19.1237 1.88601 19.5115L0 20.0652C0.503586 21.7797 2.30158 22.7615 4.01633 22.2579L5.59928 21.7931C5.90776 23.1092 6.35563 24.398 6.94419 25.6345C5.91621 24.9679 4.55222 24.917 3.44966 25.6157L1.78932 26.6681C2.74598 28.1776 4.74494 28.6257 6.25439 27.669L7.56983 26.8353C8.22039 27.9801 9.00038 29.0699 9.91151 30.0823C8.7617 29.767 7.48073 30.1015 6.63528 31.053L5.32916 32.5224C6.66476 33.7095 8.70989 33.5894 9.89721 32.2535L10.9189 31.1042C11.9553 32.0671 13.113 32.8948 14.3532 33.5737C13.0642 33.4781 11.7889 34.1658 11.196 35.4014L10.3455 37.1739C11.9566 37.9469 13.8895 37.2675 14.6625 35.6564L15.4065 34.1057C16.8386 34.7702 18.36 35.2451 19.9167 35.5122C20.2867 35.5738 20.73 35.6432 21.0908 35.6865C23.2018 35.9542 24.9211 36.55 26.5574 37.9224L27.162 37.1667C26.7397 36.8346 26.2964 36.5207 25.8264 36.2426L25.826 36.2423Z"></path>
              </svg>
              <div className="w-10 md:w-14 aspect-20/9 relative">
                <img src={award1} className="w-full h-full object-contain filter brightness-0 invert" alt="Award 1" />
              </div>
              <div className="w-10 md:w-14 aspect-20/9 relative">
                <img src={award2} className="w-full h-full object-contain filter brightness-0 invert" alt="Award 2" />
              </div>
              <div className="w-10 md:w-14 aspect-20/9 relative">
                <img src={award3} className="w-full h-full object-contain" alt="Award 3" />
              </div>
              <div className="w-10 md:w-14 aspect-20/9 relative hidden lg:block">
                <img src={award4} className="w-full h-full object-contain" alt="Award 4" />
              </div>
              <svg viewBox="0 0 28 38" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-4 md:w-6 fill-current text-white scale-x-[-1]">
                <path d="M25.826 36.2423C24.1628 35.2302 22.3284 34.9354 20.4357 34.7259C19.6852 34.6204 18.9236 34.4691 18.193 34.2705C17.3545 34.0474 16.5347 33.7576 15.7419 33.4062L16.4438 31.9431C17.2169 30.332 16.5375 28.3991 14.9263 27.6261L14.0759 29.3985C13.5361 30.5234 13.7046 31.805 14.4037 32.7394C13.3196 32.1373 12.3026 31.4146 11.3802 30.5845L12.6328 29.1752C13.8199 27.8396 13.6998 25.7945 12.364 24.6072L11.0579 26.0765C10.0602 27.199 9.98609 28.8225 10.7806 30.0168C10.6575 29.8939 10.5358 29.7692 10.4166 29.6422C9.49052 28.6654 8.6932 27.5814 8.02681 26.4223L9.41226 25.5441C10.9217 24.5875 11.3698 22.5885 10.4131 21.0791L8.75281 22.1315C7.7684 22.7554 7.23555 23.8229 7.24942 24.9087C6.7712 23.8595 6.39118 22.7641 6.11088 21.6429L7.61991 21.1998C9.33444 20.6962 10.3162 18.8982 9.81266 17.1835L7.92644 17.7374C6.85358 18.0523 6.06774 18.8744 5.75319 19.8655C5.57825 18.727 5.50281 17.5732 5.52904 16.4239L7.2633 16.4128C9.05024 16.4013 10.4897 14.9435 10.4782 13.1565L8.5124 13.1691C7.23035 13.1773 6.12736 13.93 5.61055 15.0146C5.73 13.7312 5.98818 12.4645 6.37211 11.2376L8.06062 11.7101C9.78144 12.1916 11.5669 11.1871 12.0486 9.46623L10.1554 8.93641C8.90673 8.58696 7.62424 9.02009 6.83038 9.94142C7.30904 8.72939 7.91213 7.56635 8.62664 6.47593L10.1355 7.40528C11.6568 8.34265 13.6501 7.86898 14.5873 6.3476L12.9135 5.31658C11.788 4.62331 10.4045 4.70222 9.38126 5.40589C9.87033 4.76053 10.4008 4.14639 10.9692 3.56888C11.3054 3.84679 11.7648 3.98423 12.2801 3.86023C12.6898 3.7616 13.1 3.57083 13.4724 3.24067C15.26 1.65751 15.26 0.0708753 15.26 0.0708753C13.0683 -0.225683 11.698 0.452629 10.855 1.28334C10.1931 1.93542 10.3013 2.86694 10.8194 3.42667C10.0988 4.13143 9.44456 4.88605 8.85752 5.68142C9.29 4.30204 8.75303 2.75334 7.46577 1.96057L5.792 0.929551C4.85463 2.45093 5.3283 4.44425 6.84968 5.3814L8.39642 6.33437C7.60321 7.51085 6.94961 8.76602 6.43887 10.0721C6.32463 8.76906 5.42108 7.61187 4.087 7.23857L2.19384 6.70876C1.71237 8.42958 2.71694 10.215 4.43776 10.6967L6.05409 11.1491C5.63353 12.4429 5.34824 13.7772 5.2004 15.1264C4.69182 13.9916 3.54916 13.2042 2.22571 13.2127L0.259922 13.2252C0.271412 15.0122 1.72927 16.4516 3.51621 16.4401L5.10068 16.4299C5.03933 17.8386 5.12691 19.2542 5.36667 20.6479C4.57671 19.6171 3.20665 19.1237 1.88601 19.5115L0 20.0652C0.503586 21.7797 2.30158 22.7615 4.01633 22.2579L5.59928 21.7931C5.90776 23.1092 6.35563 24.398 6.94419 25.6345C5.91621 24.9679 4.55222 24.917 3.44966 25.6157L1.78932 26.6681C2.74598 28.1776 4.74494 28.6257 6.25439 27.669L7.56983 26.8353C8.22039 27.9801 9.00038 29.0699 9.91151 30.0823C8.7617 29.767 7.48073 30.1015 6.63528 31.053L5.32916 32.5224C6.66476 33.7095 8.70989 33.5894 9.89721 32.2535L10.9189 31.1042C11.9553 32.0671 13.113 32.8948 14.3532 33.5737C13.0642 33.4781 11.7889 34.1658 11.196 35.4014L10.3455 37.1739C11.9566 37.9469 13.8895 37.2675 14.6625 35.6564L15.4065 34.1057C16.8386 34.7702 18.36 35.2451 19.9167 35.5122C20.2867 35.5738 20.73 35.6432 21.0908 35.6865C23.2018 35.9542 24.9211 36.55 26.5574 37.9224L27.162 37.1667C26.7397 36.8346 26.2964 36.5207 25.8264 36.2426L25.826 36.2423Z"></path>
              </svg>
            </div>
          </div>

          {/* Main Headline */}
          <h1 className="flex flex-col relative text-center justify-center text-white text-[15vw] md:text-[90px] lg:text-[110px] xl:text-[130px] font-sans-primary font-medium tracking-tight leading-[0.95] md:leading-[1.0]">
            <div className="w-full relative block">
              <div className="flex flex-wrap justify-center">
                <Word text="We" />
                <Word text="Create" />
              </div>
            </div>
            <div className="w-full relative block mt-2 md:mt-4">
              <div className="flex flex-wrap justify-center items-center gap-y-2">
                <Word text="Category" />
                <div
                  className="relative z-10 inline-flex shrink-0 bg-black/10 overflow-hidden mx-2 pointer-fine:mx-0 md:mx-4 js-banner-headline-thumb w-[56px] md:w-[108px] h-[56px] md:h-[108px]"
                  style={{
                    borderRadius: '15%',
                  }}
                >
                  <div className="relative w-full h-full min-w-0">
                  <img
                    src={heroImg}
                    className="js-banner-headline-thumb-img origin-center will-change-transform w-full h-full object-cover absolute inset-0 z-10"
                    alt="Category visual"
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                  />
                  </div>
                </div>
                <Word text="Leaders" />
              </div>
            </div>
          </h1>

          {/* Subheading */}
          <div className="text-white text-xl md:text-2xl lg:text-3xl font-medium tracking-tight mt-8 js-banner-fade-up">
            on every searchable platform
          </div>

          {/* Platform Logos */}
          <div className="w-full hidden md:flex justify-center items-center relative overflow-hidden z-0 mt-14 gap-x-6 lg:gap-x-12 js-banner-fade-up opacity-80">
            {platformLogos.map((logo, i) => (
              <div key={i} className="w-12 lg:w-16 h-8 lg:h-10 relative hover:scale-110 transition-transform cursor-pointer">
                <img 
                  src={logo.src} 
                  className="w-full h-full object-contain object-center absolute inset-0 filter brightness-0 invert" 
                  alt={logo.alt} 
                />
              </div>
            ))}
          </div> 
        </div>

        {/* Bottom Absolute Elements */}
        <div className="items-end justify-between absolute bottom-0 left-0 z-30 w-full p-6 md:p-8 md:px-12 flex js-banner-fade-up">
          <div className="hidden md:block flex-shrink-0 text-left">
            <p className="text-sm lg:text-base font-sans-primary leading-normal text-white mb-0 drop-shadow-md tracking-wide">
              <span className="opacity-90">Organic media planners creating, distributing & optimising</span> <br />
              <strong className="font-bold opacity-100">search-first</strong> <span className="opacity-90">content for SEO, Social, PR, Ai and LLM search</span>
            </p>
          </div>
          <div className="w-full text-center md:text-right">
            <p className="text-sm lg:text-base font-sans-primary leading-normal text-white mb-0 drop-shadow-md tracking-wide">
              <strong className="font-bold opacity-100">4 Global Offices serving</strong><br />
              <strong className="font-bold opacity-100">UK, USA (New York) & EU</strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
