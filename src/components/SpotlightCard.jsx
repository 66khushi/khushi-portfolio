import { useRef, useState } from 'react';

/**
 * Interactive card surface with a soft pointer-following radial spotlight glow.
 * Adds tactile depth without distracting neon effects.
 */
export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(196, 176, 236, 0.13)',
  as: Component = 'div',
  ...props
}) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setPos((prev) => ({ ...prev, active: false }));
  };

  return (
    <Component
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`glass-card relative overflow-hidden transition-all duration-300 hover:border-[#C4B0EC]/30 ${className}`}
      {...props}
    >
      {/* Pointer spotlight sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 65%)`,
        }}
      />
      <div className="relative z-10 flex h-full w-full flex-col">{children}</div>
    </Component>
  );
}
