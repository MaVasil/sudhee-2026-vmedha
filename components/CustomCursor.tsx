
import React, { useEffect, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('button, a, input, select, textarea, .hover-trigger')) {
        setHovering(true);
      } else {
        setHovering(false);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleHover);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleHover);
    };
  }, []);

  return (
    <>
      <div
        className="fixed top-0 left-0 w-8 h-8 pointer-events-none z-[9999] transition-transform duration-150 ease-out"
        style={{
          transform: `translate3d(${position.x - 16}px, ${position.y - 16}px, 0) scale(${hovering ? 1.8 : 1})`,
        }}
      >
        <div className="absolute inset-0 border-2 border-[#00F2FF] rounded-full opacity-50 shadow-[0_0_10px_#00F2FF]"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-1 h-1 bg-[#00F2FF] rounded-full"></div>
        </div>
        {/* Crosshairs */}
        <div className="absolute left-1/2 top-0 h-2 w-[1px] bg-[#00F2FF] -translate-x-1/2"></div>
        <div className="absolute left-1/2 bottom-0 h-2 w-[1px] bg-[#00F2FF] -translate-x-1/2"></div>
        <div className="absolute top-1/2 left-0 w-2 h-[1px] bg-[#00F2FF] -translate-y-1/2"></div>
        <div className="absolute top-1/2 right-0 w-2 h-[1px] bg-[#00F2FF] -translate-y-1/2"></div>
      </div>
      {/* Trail effect could be added here if needed */}
    </>
  );
};
