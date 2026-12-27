import React, { useRef, useState } from 'react';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  draggable?: boolean;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  draggable = false,
}) => {
  const ref = useRef<HTMLElement | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0, rot: 0, dragging: false });
  const dragStartRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--card-mouse-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--card-mouse-y', `${e.clientY - rect.top}px`);

    if (draggable && dragStartRef.current.active) {
      const dx = e.clientX - dragStartRef.current.x;
      const dy = e.clientY - dragStartRef.current.y;
      setDragOffset({
        x: Math.max(-70, Math.min(70, dx * 0.55)),
        y: Math.max(-45, Math.min(45, dy * 0.55)),
        rot: Math.max(-7, Math.min(7, dx * 0.045)),
        dragging: true,
      });
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if (!draggable) return;
    if ((e.target as HTMLElement).closest('button, a')) return;
    dragStartRef.current = { x: e.clientX, y: e.clientY, active: true };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerUp = () => {
    if (!draggable || !dragStartRef.current.active) return;
    dragStartRef.current.active = false;
    setDragOffset({ x: 0, y: 0, rot: 0, dragging: false });
  };

  return (
    <article
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      style={
        draggable
          ? {
              transform: `translate3d(${dragOffset.x}px, ${dragOffset.y}px, 0) rotate(${dragOffset.rot}deg)`,
              transition: dragOffset.dragging
                ? 'none'
                : 'transform 520ms cubic-bezier(0.34, 1.56, 0.64, 1)',
            }
          : undefined
      }
      className={`spotlight-card ${draggable ? 'ip-drag-card' : ''} ${
        dragOffset.dragging ? 'is-dragging' : ''
      } ${className}`}
    >
      {children}
    </article>
  );
};
