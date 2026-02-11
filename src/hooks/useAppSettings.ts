import { useAppSelector } from '../store/hooks'

/**
 * Custom hook that returns the full application settings object.
 *
 * Provides access to all global settings stored in state, such as
 * theme and language.
 *
 * @returns {SettingsState} The current application settings.
 */

export const useAppSettings = () => {
  return useAppSelector((s) => s.settings)
}
