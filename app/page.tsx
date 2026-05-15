'use client';

import { useState } from 'react';
import ShapesMorphing from './ShapesMorphing';

interface Shape {
  id: number;
  color: string;
}

const SHAPE_CONFIGS: Shape[] = [
  { id: 1, color: '#FF8C42' },    // orange
  { id: 2, color: '#FFD95A' },    // yellow
  { id: 3, color: '#C9A8E8' },    // lavender
  { id: 4, color: '#87CEEB' },    // sky blue
  { id: 5, color: '#AADB1E' },    // lime green
];

export default function Home() {
  const [shapes, setShapes] = useState<Shape[]>([]);

  const handleAddShape = () => {
    if (shapes.length < SHAPE_CONFIGS.length) {
      const nextShapeConfig = SHAPE_CONFIGS[shapes.length];
      setShapes([...shapes, nextShapeConfig]);
    }
  };

  const isMaxShapes = shapes.length === SHAPE_CONFIGS.length;

  return (
    <div className="flex items-center justify-center w-full h-screen" style={{ backgroundColor: '#F5F5F5' }}>
      <div className="flex items-center" style={{ gap: '32px' }}>
        {/* Main Box with SVG morphing shapes */}
        <div 
          className="relative"
          style={{
            width: '380px',
            height: '520px',
            backgroundColor: '#FFFFFF',
            border: '1px solid #E0E0E0',
            borderRadius: '24px',
            overflow: 'hidden',
          }}
        >
          <ShapesMorphing totalShapes={shapes.length} />
        </div>

        {/* Plus Button */}
        <button
          onClick={handleAddShape}
          disabled={isMaxShapes}
          className="flex items-center justify-center flex-shrink-0 transition-colors"
          style={{
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            backgroundColor: isMaxShapes ? '#E8E8E8' : '#E8E8E8',
            color: '#333333',
            border: 'none',
            cursor: isMaxShapes ? 'not-allowed' : 'pointer',
            opacity: isMaxShapes ? 0.5 : 1,
            fontSize: '24px',
            fontWeight: '300',
            transition: 'background-color 200ms',
          }}
          onMouseEnter={(e) => {
            if (!isMaxShapes) {
              e.currentTarget.style.backgroundColor = '#D0D0D0';
            }
          }}
          onMouseLeave={(e) => {
            if (!isMaxShapes) {
              e.currentTarget.style.backgroundColor = '#E8E8E8';
            }
          }}
          aria-label="Add"
        >
          +
        </button>
      </div>
    </div>
  );
}
