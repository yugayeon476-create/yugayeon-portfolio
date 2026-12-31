import React, { useEffect, useState } from 'react';

interface MagnifierLoupeProps {
  active: boolean;
  containerRef: React.RefObject<HTMLDivElement | null>;
}

export const MagnifierLoupe: React.FC<MagnifierLoupeProps> = ({
  active,
  containerRef,
}) => {
  const [pos, setPos] = useState<{ x: number; y: number; visible: boolean }>({
    x: 0,
    y: 0,
    visible: false,
  });

  useEffect(() => {
    const el = containerRef.current;
    if (!active || !el) return;

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = el.getBoundingClientRect();
      setPos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        visible: true,
      });
    };

    const handleLeave = () => {
      setPos((prev) => ({ ...prev, visible: false }));
    };

    el.addEventListener('pointermove', handleMove);
    el.addEventListener('pointerleave', handleLeave);
    return () => {
      el.removeEventListener('pointermove', handleMove);
      el.removeEventListener('pointerleave', handleLeave);
    };
  }, [active, containerRef]);

  if (!active || !pos.visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed md:absolute z-40 hidden md:block"
      style={{
        left: 0,
        top: 0,
        transform: `translate3d(${pos.x - 74}px, ${pos.y - 74}px, 0)`,
        willChange: 'transform',
      }}
    >
      {/* Brass handle angled bottom-left */}
      <div
        className="absolute"
        style={{
          width: 118,
          height: 15,
          left: -76,
          top: 128,
          transform: 'rotate(-36deg)',
          transformOrigin: 'right center',
          borderRadius: 999,
          background:
            'linear-gradient(180deg, #e7c989 0%, #b78a44 45%, #69491d 100%)',
          boxShadow: '0 8px 18px rgba(0,0,0,0.55)',
        }}
      />

      {/* Brass ferrule collar */}
      <div
        className="absolute"
        style={{
          width: 18,
          height: 18,
          left: 10,
          top: 114,
          transform: 'rotate(-36deg)',
          borderRadius: 3,
          background: 'linear-gradient(180deg, #f2d89f 0%, #a97e3b 60%, #5c3f18 100%)',
          boxShadow: '0 4px 10px rgba(0,0,0,0.4)',
        }}
      />

      {/* Optical glass lens */}
      <div
        className="relative w-[148px] h-[148px] rounded-full"
        style={{
          backdropFilter: 'brightness(1.13) contrast(1.09) saturate(1.12)',
          WebkitBackdropFilter: 'brightness(1.13) contrast(1.09) saturate(1.12)',
          border: '6px solid transparent',
          background:
            'radial-gradient(circle at 30% 25%, rgba(255, 248, 224, 0.28) 0%, rgba(255, 240, 200, 0.04) 48%, rgba(42, 24, 8, 0.18) 100%) padding-box, linear-gradient(145deg, #f3d99d 0%, #b98b44 38%, #6d4b1e 72%, #d5ad64 100%) border-box',
          boxShadow:
            '0 18px 36px rgba(0,0,0,0.48), inset 0 0 22px rgba(255, 244, 214, 0.22), inset 0 -10px 24px rgba(52, 30, 10, 0.26)',
        }}
      >
        {/* Specular sunlight glint */}
        <div
          className="absolute top-4 left-6 w-12 h-5 rounded-full -rotate-25 opacity-60 blur-[1px]"
          style={{
            background:
              'linear-gradient(90deg, rgba(255,255,245,0.85), rgba(255,250,220,0))',
          }}
        />
        <div
          className="absolute bottom-5 right-6 w-6 h-2.5 rounded-full -rotate-25 opacity-35 blur-[1px]"
          style={{
            background: 'rgba(255,248,218,0.8)',
          }}
        />
      </div>
    </div>
  );
};
