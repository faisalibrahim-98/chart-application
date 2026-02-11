import { useAppSelector } from '../store/hooks'
import { Theme } from '../interfaces'

/**
 * Custom hook that returns the current application theme.
 *
 * Reads the theme value from the global settings state.
 *
 * @returns {Theme} The active theme (e.g. 'light' or 'dark').
 */
export const useTheme = (): Theme => {
  return useAppSelector((s) => s.settings.theme)
}
