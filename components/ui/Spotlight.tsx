'use client';
import { useEffect } from 'react';

/** One delegated listener that feeds cursor coordinates to every `.spot` card. */
export default function Spotlight() {
  useEffect(() => {
    const move = (e: PointerEvent) => {
      const card = (e.target as Element).closest?.<HTMLElement>('.spot');
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty('--x', `${e.clientX - box.left}px`);
      card.style.setProperty('--y', `${e.clientY - box.top}px`);
    };
    document.addEventListener('pointermove', move, { passive: true });
    return () => document.removeEventListener('pointermove', move);
  }, []);
  return null;
}
