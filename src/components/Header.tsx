import React, { useState, useEffect, useRef } from 'react';
import Navbar from './Navbar';
import MobileMenu from './MobileMenu';

// Full menu items structure including sub-items for the mobile accordion
const menuItems = [
  {
    id: 'services',
    label: 'Services',
    href: '#',
    subItems: [
      { label: 'Search & Growth Strategy', href: '#' },
      { label: 'Onsite SEO', href: '#' },
      { label: 'Content Experience', href: '#' },
      { label: 'B2B Marketing', href: '#' },
      { label: 'Digital PR', href: '#' },
      { label: 'Social Media & Campaigns', href: '#' },
      { label: 'Data & Insights', href: '#' },
      { label: 'Social SEO/Search', href: '#' },
    ]
  },
  {
    id: 'international',
    label: 'International',
    href: '#',
    subItems: [
      { label: 'US Digital PR', href: '#' },
      { label: 'Spain Digital PR', href: '#' },
      { label: 'Germany Digital PR', href: '#' },
      { label: 'Netherlands Digital PR', href: '#' },
    ]
  },
  {
    id: 'about',
    label: 'About',
    href: '#',
    subItems: [
      { label: 'About Us', href: '#' },
      { label: 'Meet The Risers', href: '#' },
      { label: 'Culture', href: '#' },
      { label: 'Testimonials', href: '#' },
    ]
  },
  { id: 'work', label: 'Work', href: '#', hasCount: 25 },
  { id: 'careers', label: 'Careers', href: '#' },
  { id: 'blog', label: 'Blog', href: '#' },
];

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [hideHeader, setHideHeader] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const lastScrollY = useRef(0);

  // Check if current active menu has sub-items (to show overlay)
  const showOverlay = activeMenu === 'services' || activeMenu === 'international' || activeMenu === 'about';

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      setIsScrolled(currentScrollY > 20);

      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setHideHeader(true);
      } else {
        setHideHeader(false);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Full-screen Dark Overlay - Moved here to cover whole website */}
      <div
        className={`fixed inset-0 w-screen h-screen bg-black/40 backdrop-blur-md pointer-events-none transition-opacity duration-300 ease-in-out z-[80] ${showOverlay ? 'opacity-100' : 'opacity-0'
          }`}
      />

      <header
        className={`fixed top-0 left-0 w-full z-[90] transition-transform duration-500  ${hideHeader ? '-translate-y-full' : 'translate-y-0'
          }`}
      >
        {/* Announcement Bar */}
        {!isScrolled && (
          <div className="w-full px-2 py-2 md:px-2 md:py-2">
            <div className="w-full bg-[#B5F3D8] rounded-full py-2.5  px-4 flex justify-center items-center group cursor-pointer text-grey-900">
              <a
                href="/"
                className="relative overflow-hidden h-3 md:h-4  tracking-tight flex items-center"
              >
                <div className="transition-transform md:block hidden  duration-300 text-sm font-bold group-hover:-translate-y-full">
                  🚨 The Category Leaderboard-Live Now
                </div>
                <div className="block md:hidden text-[11px] font-bold text-center leading-tight transition-transform duration-300">
                  🚨 The Category Leaderboard-Live Now
                </div>
              </a>
            </div>
          </div>
        )}

        {/* Main Nav */}
        <Navbar
          isScrolled={isScrolled}
          activeMenu={activeMenu}
          setActiveMenu={setActiveMenu}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        />
      </header>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        menuItems={menuItems}
      />
    </>
  );
};

export default Header;
