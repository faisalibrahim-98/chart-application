import { getBounds } from '../utils/calculations'
import { useTheme } from '../hooks/useTheme'
import { useEffect, useRef } from 'react'
import { ChartLine } from '../interfaces'
import './ChartCanvas.css'

interface CanvasProps {
  lines: ChartLine[]
}

/**
 * Canvas-based line chart renderer.
 *
 * Draws a responsive chart onto an HTML canvas which includes:
 * - background fill
 * - grid and axes
 * - axis tick labels
 * - one or more line series with point markers
 *
 * The chart scales data points into plot coordinates using computed bounds.
 *
 * @component
 * @param {CanvasProps} props - Props for the chart canvas.
 * @param {ChartLine[]} props.lines - Line series to render on the canvas.
 */

const ChartCanvas = ({ lines }: CanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const theme = useTheme()

  const WIDTH = 1000
  const HEIGHT = 520

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = WIDTH
    canvas.height = HEIGHT

    // Colors
    const bg = theme === 'dark' ? '#0f172a' : '#ffffff'
    const axis = theme === 'dark' ? '#94a3b8' : '#6b7280'
    const text = theme === 'dark' ? '#e5e7eb' : '#111827'

    // Layout
    const padding = { left: 50, right: 20, top: 20, bottom: 40 }
    const plotW = WIDTH - padding.left - padding.right
    const plotH = HEIGHT - padding.top - padding.bottom

    // Bounds (min/max only)
    const { minX, maxX, minY, maxY } = getBounds(lines)
    const rangeX = maxX - minX || 1
    const rangeY = maxY - minY || 1

    // Minimal mapping functions
    const toX = (x: number) => padding.left + ((x - minX) / rangeX) * plotW
    const toY = (y: number) => padding.top + (1 - (y - minY) / rangeY) * plotH

    // Clear + background
    ctx.clearRect(0, 0, WIDTH, HEIGHT)
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, WIDTH, HEIGHT)

    // Axes
    ctx.strokeStyle = axis
    ctx.lineWidth = 1.5
    ctx.beginPath()
    ctx.moveTo(padding.left, padding.top)
    ctx.lineTo(padding.left, HEIGHT - padding.bottom)
    ctx.lineTo(WIDTH - padding.right, HEIGHT - padding.bottom)
    ctx.stroke()

    // Axis values
    const TICKS = 5
    ctx.fillStyle = text
    ctx.font = '12px system-ui, sans-serif'

    // Y axis values
    ctx.textAlign = 'right'
    ctx.textBaseline = 'middle'
    for (let i = 0; i <= TICKS; i++) {
      const t = i / TICKS
      const value = maxY - t * rangeY
      const y = padding.top + t * plotH
      ctx.fillText(Math.round(value).toString(), padding.left - 6, y)
    }

    // X axis values
    ctx.textAlign = 'center'
    ctx.textBaseline = 'top'
    for (let i = 0; i <= TICKS; i++) {
      const t = i / TICKS
      const value = minX + t * rangeX
      const x = padding.left + t * plotW
      ctx.fillText(Math.round(value).toString(), x, HEIGHT - padding.bottom + 6)
    }

    // Plot lines
    for (const line of lines) {
      const pts = line.points
      if (!pts.length) continue

      ctx.strokeStyle = line.color
      ctx.lineWidth = 2

      ctx.beginPath()
      ctx.moveTo(toX(pts[0].x), toY(pts[0].y))
      for (let i = 1; i < pts.length; i++) {
        ctx.lineTo(toX(pts[i].x), toY(pts[i].y))
      }
      ctx.stroke()
    }
  }, [lines, theme])

  return (
    <div className="cc-wrapper" style={{ width: WIDTH }}>
      <canvas ref={canvasRef} className="cc-canvas" />
    </div>
  )
}
export default ChartCanvas
