import { createSlice } from '@reduxjs/toolkit'
import { ChartState } from '../interfaces'

const initialState: ChartState = {
  lines: []
}

const chartSlice = createSlice({
  name: 'chart',
  initialState,
  reducers: {
    storeChartData(state, action) {
      state.lines = action.payload
    },
    clearChartData(state) {
      state.lines = []
    }
  }
})

export const { storeChartData, clearChartData } = chartSlice.actions
export default chartSlice.reducer
