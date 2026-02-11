import { ChartLine } from '../interfaces'
import './ChartLegend.css'

interface ChartLegendProps {
  lines: ChartLine[]
}

/**
 * Chart legend component that displays labels and color indicators
 * for each chart line.
 *
 * Renders a list of legend items showing the line name alongside
 * its associated color.
 *
 * @component
 * @param {ChartLegendProps} props - Props for the legend component.
 * @param {ChartLine[]} props.lines - Chart lines to display in the legend.
 */

const ChartLegend = ({ lines }: ChartLegendProps) => {
  return (
    <>
      <div className="cl-wrapper">
        {lines.map((l) => (
          <div key={l.name} className="cl-legend">
            <span className="cl-box" style={{ background: l.color }} />
            <p>{l.name}</p>
          </div>
        ))}
      </div>
    </>
  )
}
export default ChartLegend
