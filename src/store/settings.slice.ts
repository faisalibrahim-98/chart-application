import { createSlice } from '@reduxjs/toolkit'
import { SettingsState } from '../interfaces'

const initialState: SettingsState = {
  theme: 'light',
  language: 'en'
}

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setTheme(state, action) {
      state.theme = action.payload
    },
    setLanguage(state, action) {
      state.language = action.payload
    }
  }
})

export const settingsActions = settingsSlice.actions
export default settingsSlice.reducer
