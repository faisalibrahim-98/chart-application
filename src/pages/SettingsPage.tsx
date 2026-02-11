import { settingsActions } from '../store/settings.slice'
import { useAppSettings } from '../hooks/useAppSettings'
import { useAppDispatch } from '../store/hooks'
import Button from '../ui_components/Button'
import { Theme } from '../interfaces'
import './SettingsPage.css'

/**
 * Settings page that allows the user to configure global application options
 * such as theme and language.
 *
 * Reads current settings from the store and dispatches updates via
 * Redux actions when the user changes a setting.
 *
 * @component
 */
const SettingsPage = () => {
  const dispatch = useAppDispatch()
  const settings = useAppSettings()

  const setTheme = (theme: Theme) => dispatch(settingsActions.setTheme(theme))
  const setLanguage = (language: string) => dispatch(settingsActions.setLanguage(language))

  return (
    <div className="sp-wrapper">
      <h1>Settings</h1>

      <div className="sp-panel">
        <div className="sp-setting sp-setting-gap">
          <div className="sp-label">Theme</div>
          <div className="sp-options">
            <Button
              variant="secondary"
              state={settings.theme === 'light' ? 'disabled' : 'default'}
              onClick={() => setTheme('light')}>
              Light
            </Button>
            <Button
              variant="secondary"
              state={settings.theme === 'dark' ? 'disabled' : 'default'}
              onClick={() => setTheme('dark')}>
              Dark
            </Button>
          </div>
          <div className="sp-selection">
            Current: <code>{settings.theme}</code>
          </div>
        </div>

        <div className="sp-setting">
          <div className="sp-label">Language</div>
          <select
            className="sp-dropdown"
            value={settings.language}
            onChange={(e) => setLanguage(e.target.value)}>
            <option value="en">English</option>
            <option value="de">German</option>
          </select>

          <div className="sp-selection">
            Current: <code>{settings.language}</code>
          </div>
        </div>
      </div>
    </div>
  )
}
export default SettingsPage
