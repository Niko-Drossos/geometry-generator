import type { Point } from '../types';

/**
 * Vertices of a regular polygon centered at (centerX, centerY) with given radius.
 * First vertex is at the top (12 o'clock); vertices go clockwise.
 */
export function getPolygonVertices(
  sides: number,
  centerX: number,
  centerY: number,
  radius: number
): Point[] {
  if (sides < 3) return [];
  const vertices: Point[] = [];
  const angleStep = (2 * Math.PI) / sides;
  // Start from top: -Math.PI/2 so first point is at 12 o'clock
  const startAngle = -Math.PI / 2;
  for (let i = 0; i < sides; i++) {
    const angle = startAngle + i * angleStep;
    vertices.push({
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle),
    });
  }
  return vertices;
}

/**
 * Returns pairs of vertex indices to connect for a given skip.
 * Each edge is [fromIndex, toIndex]; from i to (i + skip) % sides.
 */
export function getSkipEdges(sides: number, skip: number): [number, number][] {
  if (sides < 3) return [];
  const effectiveSkip = ((skip % sides) + sides) % sides;
  if (effectiveSkip === 0) return [];
  const edges: [number, number][] = [];
  for (let i = 0; i < sides; i++) {
    const j = (i + effectiveSkip) % sides;
    edges.push([i, j]);
  }
  return edges;
}
