export type VisualState = 'default' | 'hover' | 'active' | 'focus' | 'disabled' | 'selected'
export type ButtonVariant = 'primary' | 'secondary' | 'text'
export type IconPosition = 'before' | 'after' | 'only'
export type ButtonSize = 'regular' | 'large'

export type Theme = 'light' | 'dark'

export interface ChartPoint {
  x: number
  y: number
}

export interface ChartLine {
  name: string
  color: string
  points: ChartPoint[]
}

export interface ChartApiResponse {
  status: 'OK' | 'ERROR'
  items: ChartLine[]
}

export interface ChartBounds {
  minX: number
  maxX: number
  minY: number
  maxY: number
}

// Store Interfaces

// Settings Store Interface

export interface SettingsState {
  theme: Theme
  language: string
}

// Chart Store Interface

export interface ChartState {
  lines: ChartLine[]
}
