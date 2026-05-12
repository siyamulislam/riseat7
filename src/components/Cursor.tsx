import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const Cursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [icon] = useState<string | null>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const onMouseMove = (e: MouseEvent) => {
      gsap.to(cursor, {
        x: e.clientX - cursor.clientWidth / 2,
        y: e.clientY - cursor.clientHeight / 2,
        duration: 0.1,
        ease: 'power2.out',
      });
    };

    const onMouseDown = () => setActive(true);
    const onMouseUp = () => setActive(false);

    const handleHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('button, a')) {
        setActive(true);
      } else {
        setActive(false);
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('mouseover', handleHover);

    document.body.classList.add('hide-cursor');

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('mouseover', handleHover);
      document.body.classList.remove('hide-cursor');
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className={`fixed top-0 left-0 w-8 h-8 rounded-full z-9999 pointer-events-none transition-transform duration-300 ${
        active ? 'scale-[4] bg-mint mix-blend-difference' : 'scale-100 bg-mint'
      } hidden lg:flex items-center justify-center`}
    >
      {icon && <i className={`fa-regular ${icon} text-[4px] text-grey-900`} />}
    </div>
  );
};

export default Cursor;
