'use client';

import { motion } from 'framer-motion';

interface ShapeBlobProps {
  color: string;
  id: number;
  index: number;
  totalShapes: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

const getAsymmetricBorderRadius = (index: number): string => {
  const radiusMap: Record<number, string> = {
    0: '32px 8px 32px 32px',    // orange - missing bottom-right
    1: '32px 32px 32px 8px',    // yellow - bottom-left inward
    2: '60px 60px 32px 32px',   // lavender - pill-like top
    3: '8px 32px 32px 32px',    // blue - top-left flat
    4: '32px 8px 32px 32px',    // lime - top-right flat
  };
  return radiusMap[index] || '32px';
};

export default function ShapeBlob({ color, id, index, totalShapes, x, y, width, height }: ShapeBlobProps) {
  // Before 3 shapes: use uniform border-radius (32px)
  // At 3+ shapes: use asymmetric border-radius with animation
  const borderRadius = totalShapes <= 2 ? '32px' : getAsymmetricBorderRadius(index);

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0, x, y }}
      animate={{ x, y, scale: 1, opacity: 1, borderRadius }}
      transition={{
        x: { type: 'spring', stiffness: 180, damping: 22 },
        y: { type: 'spring', stiffness: 180, damping: 22 },
        scale: { type: 'spring', stiffness: 180, damping: 22 },
        opacity: { type: 'spring', stiffness: 180, damping: 22 },
        borderRadius: { duration: 0.4, ease: 'easeInOut' },
      }}
      className="absolute"
      style={{
        width: `${width}px`,
        height: `${height}px`,
        backgroundColor: color,
      }}
    />
  );
}
