import React from 'react';

const DARK_SPARKLES = [
  { top: '10%', left: '8%', size: 14, color: '#FDE68A', delay: '0s', duration: '3.1s' },
  { top: '18%', left: '88%', size: 18, color: '#F9A8D4', delay: '0.7s', duration: '3.8s' },
  { top: '34%', left: '16%', size: 10, color: '#E0E7FF', delay: '1.3s', duration: '2.9s' },
  { top: '26%', left: '62%', size: 12, color: '#FDE68A', delay: '0.4s', duration: '3.4s' },
  { top: '54%', left: '92%', size: 16, color: '#FDE68A', delay: '1.8s', duration: '4.1s' },
  { top: '68%', left: '6%', size: 13, color: '#F9A8D4', delay: '0.9s', duration: '3.3s' },
  { top: '82%', left: '78%', size: 15, color: '#C4B5FD', delay: '1.5s', duration: '3.6s' },
  { top: '88%', left: '34%', size: 11, color: '#FDE68A', delay: '2.1s', duration: '2.8s' },
];

const LIGHT_SPARKLES = [
  { top: '12%', left: '10%', size: 14, color: '#D97706', delay: '0.2s', duration: '3.4s' },
  { top: '20%', left: '89%', size: 16, color: '#DB2777', delay: '0.8s', duration: '3.9s' },
  { top: '52%', left: '94%', size: 12, color: '#7C3AED', delay: '1.4s', duration: '3.2s' },
  { top: '78%', left: '7%', size: 15, color: '#D97706', delay: '0.6s', duration: '3.7s' },
  { top: '86%', left: '84%', size: 13, color: '#DB2777', delay: '1.9s', duration: '3.5s' },
];

export default function GlitterField({ theme = 'dark' }) {
  const sparkles = theme === 'dark' ? DARK_SPARKLES : LIGHT_SPARKLES;

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden z-0 select-none"
      aria-hidden="true"
    >
      {sparkles.map((sp, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          width={sp.size}
          height={sp.size}
          fill={sp.color}
          className="absolute animate-twinkle drop-shadow-[0_0_8px_rgba(253,230,138,0.65)]"
          style={{
            top: sp.top,
            left: sp.left,
            animationDelay: sp.delay,
            animationDuration: sp.duration,
          }}
        >
          <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
        </svg>
      ))}
    </div>
  );
}
