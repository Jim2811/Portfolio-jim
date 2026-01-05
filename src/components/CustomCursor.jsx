import { useEffect, useState } from 'react';

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    document.addEventListener('mousemove', updateMousePosition);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      document.removeEventListener('mousemove', updateMousePosition);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, []);

  return (
    <>
      {/* Main cursor dot */}
      <div
        className={`fixed top-0 left-0 w-4 h-4 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full pointer-events-none z-50 transition-opacity duration-300 ${
          isVisible ? 'opacity-80' : 'opacity-0'
        }`}
        style={{
          transform: `translate(${mousePosition.x - 8}px, ${mousePosition.y - 8}px)`,
          boxShadow: '0 0 30px rgba(59, 130, 246, 0.6), 0 0 60px rgba(147, 51, 234, 0.4), 0 0 90px rgba(59, 130, 246, 0.2)',
        }}
      />

      {/* Outer ring */}
      <div
        className={`fixed top-0 left-0 w-12 h-12 border-2 border-blue-400/30 rounded-full pointer-events-none z-40 transition-all duration-500 ease-out ${
          isVisible ? 'opacity-60 scale-100' : 'opacity-0 scale-0'
        }`}
        style={{
          transform: `translate(${mousePosition.x - 24}px, ${mousePosition.y - 24}px)`,
          animation: 'pulse 2s infinite',
        }}
      />

      {/* Trailing particles */}
      <div
        className={`fixed top-0 left-0 w-2 h-2 bg-pink-400/40 rounded-full pointer-events-none z-30 transition-all duration-700 ease-out ${
          isVisible ? 'opacity-40' : 'opacity-0'
        }`}
        style={{
          transform: `translate(${mousePosition.x - 4}px, ${mousePosition.y - 4}px)`,
          animation: 'float 3s infinite ease-in-out',
        }}
      />
    </>
  );
};

export default CustomCursor;