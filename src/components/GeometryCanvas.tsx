import type { RefObject } from 'react';
import { useEffect, useRef, useState } from 'react';
import type { SkipConfig } from '../types';
import { getPolygonVertices, getSkipEdges } from '../utils/geometry';

const DEFAULT_SKIP_COLORS = ['#e11d48', '#2563eb', '#16a34a', '#ca8a04', '#9333ea'];

function getSkipColor(index: number, config: SkipConfig): string {
  return config.color ?? DEFAULT_SKIP_COLORS[index % DEFAULT_SKIP_COLORS.length];
}

interface GeometryCanvasProps {
  sides: number;
  skips: SkipConfig[];
  canvasRef: RefObject<HTMLCanvasElement | null>;
  showBackground: boolean;
  backgroundColor: string;
}

export function GeometryCanvas({
  sides,
  skips,
  canvasRef,
  showBackground,
  backgroundColor,
}: GeometryCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 800, height: 600 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const observer = new ResizeObserver((entries) => {
      const { width, height } = entries[0]?.contentRect ?? { width: 800, height: 600 };
      setSize((prev) => {
        const w = Math.max(200, Math.floor(width));
        const h = Math.max(200, Math.floor(height));
        if (prev.width === w && prev.height === h) return prev;
        return { width: w, height: h };
      });
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const { width, height } = size;
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const margin = 40;
    const cx = width / 2;
    const cy = height / 2;
    const radius = Math.min(width, height) / 2 - margin;

    ctx.clearRect(0, 0, width, height);
    if (showBackground) {
      ctx.fillStyle = backgroundColor;
      ctx.fillRect(0, 0, width, height);
    }

    const vertices = getPolygonVertices(sides, cx, cy, radius);
    if (vertices.length === 0) return;

    // Draw skip patterns (lines)
    skips.forEach((config, skipIndex) => {
      const effectiveSkip = ((config.value % sides) + sides) % sides;
      if (effectiveSkip === 0) return;

      ctx.strokeStyle = getSkipColor(skipIndex, config);
      ctx.lineWidth = 2;
      ctx.beginPath();

      const edges = getSkipEdges(sides, config.value);
      edges.forEach(([i, j]) => {
        ctx.moveTo(vertices[i].x, vertices[i].y);
        ctx.lineTo(vertices[j].x, vertices[j].y);
      });
      ctx.stroke();
    });

    // Polygon outline
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(vertices[0].x, vertices[0].y);
    for (let i = 1; i < vertices.length; i++) {
      ctx.lineTo(vertices[i].x, vertices[i].y);
    }
    ctx.closePath();
    ctx.stroke();

    // Vertex dots
    const dotRadius = 4;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    vertices.forEach((v) => {
      ctx.beginPath();
      ctx.arc(v.x, v.y, dotRadius, 0, 2 * Math.PI);
      ctx.fill();
    });
  }, [sides, skips, size, showBackground, backgroundColor]);

  return (
    <div ref={containerRef} style={{ flex: 1, minWidth: 0, minHeight: 400 }}>
      <canvas
        ref={canvasRef}
        width={size.width}
        height={size.height}
        style={{ display: 'block', width: '100%', height: '100%', objectFit: 'contain' }}
        aria-label="Geometry drawing"
      />
    </div>
  );
}
