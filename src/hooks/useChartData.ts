import { useAppSelector } from '../store/hooks'
import { ChartLine } from '../interfaces'

/**
 * Custom hook that returns the stored chart lines data from redux.
 *
 * @returns {ChartLine[]} The current stored Chart Data.
 */

export const useChartData = (): ChartLine[] => {
  return useAppSelector((s) => s.chart.lines)
}
