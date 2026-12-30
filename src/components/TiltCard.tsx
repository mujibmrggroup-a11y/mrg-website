import { useRef, useState, type ReactNode, type MouseEvent } from 'react';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  dark?: boolean;
  onClick?: () => void;
  asButton?: boolean;
  ariaLabel?: string;
}

/**
 * Refined architectural 3D perspective card.
 * Activates subtle tilt and MRG-tinted sheen only on fine-pointer desktop devices
 * so phones and touchscreens stay instant and flicker-free.
 */
export function TiltCard({
  children,
  className = '',
  maxTilt = 3.2,
  dark = false,
  onClick,
  asButton = false,
  ariaLabel,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement | HTMLButtonElement | null>(null);
  const [transform, setTransform] = useState<string>('');
  const [glare, setGlare] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const handleMove = (e: MouseEvent<HTMLElement>) => {
    if (
      typeof window === 'undefined' ||
      !window.matchMedia('(pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 2 * maxTilt;
    const rotateX = (0.5 - py) * 2 * maxTilt;

    setTransform(
      `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -4px, 0)`
    );
    setGlare({ x: px * 100, y: py * 100, active: true });
  };

  const handleLeave = () => {
    setTransform('');
    setGlare((prev) => ({ ...prev, active: false }));
  };

  const sharedClass = `relative overflow-hidden transform-gpu transition-[transform,box-shadow,border-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${className}`;
  const inlineTransform = transform ? { transform } : undefined;

  const glareOverlay = (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-200"
      style={{
        opacity: glare.active ? 1 : 0,
        background: dark
          ? `radial-gradient(420px circle at ${glare.x}% ${glare.y}%, rgba(132, 178, 46, 0.16), transparent 65%)`
          : `radial-gradient(380px circle at ${glare.x}% ${glare.y}%, rgba(67, 130, 199, 0.10), transparent 65%)`,
      }}
    />
  );

  if (asButton) {
    return (
      <button
        ref={cardRef as React.RefObject<HTMLButtonElement>}
        type="button"
        aria-label={ariaLabel}
        onClick={onClick}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={inlineTransform}
        className={`${sharedClass} text-left cursor-pointer`}
      >
        {glareOverlay}
        {children}
      </button>
    );
  }

  return (
    <div
      ref={cardRef as React.RefObject<HTMLDivElement>}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={inlineTransform}
      className={sharedClass}
    >
      {glareOverlay}
      {children}
    </div>
  );
}
