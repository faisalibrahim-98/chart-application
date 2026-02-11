import { configureStore } from '@reduxjs/toolkit'
import settingsReducer from './settings.slice'
import chartReducer from './chart.slice'

const store = configureStore({
  reducer: {
    settings: settingsReducer,
    chart: chartReducer
  }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export default store
