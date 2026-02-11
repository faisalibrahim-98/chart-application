import { ChartApiResponse, ChartLine } from './interfaces'

/**
 * Function responsible for calling the custom brainx api to get chartdata.
 *
 * @returns {Promise<ChartLine[]>} A prmoise which holds the data for the chart
 */
export const getChartData = async (): Promise<ChartLine[]> => {
  try {
    const res = await fetch('/api/chart-data')
    if (!res.ok) throw new Error(`Request failed (${res.status})`)

    const json = (await res.json()) as ChartApiResponse

    if (json.status !== 'OK') {
      throw new Error('Unexpected API response shape')
    }

    return json.items
  } catch (error) {
    console.log(`API Failed becuase of ${error}`)
    throw new Error('Chart API Failed')
  }
}
