import { useChartData } from '../hooks/useChartData'
import { storeChartData } from '../store/chart.slice'
import ChartLegend from '../components/ChartLegend'
import ChartCanvas from '../components/ChartCanvas'
import { useAppDispatch } from '../store/hooks'
import { useEffect, useState } from 'react'
import { getChartData } from '../request'
import { ChartLine } from '../interfaces'
import './ChartPage.css'

/**
 * Chart page responsible for fetching, storing, and displaying chart data.
 *
 * Loads chart data from the API on first render if it is not already
 * available in the global store, caches it in Redux and then renders the
 * chart legend and canvas once data is ready.
 *
 * @component
 */
const ChartPage = () => {
  const [chartData, setChartData] = useState<ChartLine[] | undefined>(undefined)
  const [isLoading, setIsLoading] = useState<boolean>(false)

  const dispatch = useAppDispatch()
  const existingChartData = useChartData()

  /**
   * Fetches chart data from the API and updates both local and global state.
   *
   * Sets the loading flag while the request is in progress, stores the
   * retrieved data in component state, and dispatches it to Redux for
   * global availability.
   *
   * @async
   * @returns {Promise<void>} Resolves when the chart data has been fetched and stored.
   */
  const chartDataFetch = async (): Promise<void> => {
    setIsLoading(true)
    const data = await getChartData()
    setChartData(data)
    dispatch(storeChartData(data))
    setIsLoading(false)
  }

  useEffect(() => {
    // Get stored chart data from redux. If not stored fetch new.
    existingChartData && existingChartData.length
      ? setChartData(existingChartData)
      : chartDataFetch()
  }, [])

  return (
    <div className="cp-wrapper">
      {isLoading && <div className="cp-loading">Loading chart…</div>}

      {!isLoading && chartData && (
        <div className="cp-chart">
          <ChartLegend lines={chartData} />
          <ChartCanvas lines={chartData} />
        </div>
      )}
    </div>
  )
}
export default ChartPage
