import type { SkipConfig } from './types';

export const DEFAULT_SKIP_COLORS = [
  '#e11d48',
  '#2563eb',
  '#16a34a',
  '#ca8a04',
  '#9333ea',
];

export function getSkipDisplayColor(index: number, config: SkipConfig): string {
  return (
    config.color ?? DEFAULT_SKIP_COLORS[index % DEFAULT_SKIP_COLORS.length]
  );
}
