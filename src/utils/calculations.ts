import { ChartBounds, ChartLine } from '../interfaces'

/**
 * Computes the minimum and maximum X and Y values across all chart lines.
 * Ensures valid, non-zero ranges by applying sensible defaults and guards.
 *
 * @param {ChartLine[]} lines - Array of chart lines containing points.
 * @returns {ChartBounds} The calculated bounds covering all points.
 */
export const getBounds = (lines: ChartLine[]): ChartBounds => {
  let minX = Number.POSITIVE_INFINITY
  let maxX = Number.NEGATIVE_INFINITY
  let minY = Number.POSITIVE_INFINITY
  let maxY = Number.NEGATIVE_INFINITY

  for (const line of lines) {
    for (const p of line.points) {
      if (p.x < minX) minX = p.x
      if (p.x > maxX) maxX = p.x
      if (p.y < minY) minY = p.y
      if (p.y > maxY) maxY = p.y
    }
  }

  if (!Number.isFinite(minX) || !Number.isFinite(minY)) {
    return { minX: 0, maxX: 1, minY: 0, maxY: 1 }
  }

  if (minX === maxX) maxX = minX + 1
  if (minY === maxY) maxY = minY + 1

  return { minX, maxX, minY, maxY }
}
