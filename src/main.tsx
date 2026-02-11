import { Navigate, Route, Routes } from 'react-router-dom'
import SettingsPage from './pages/SettingsPage'
import ButtonsPage from './pages/ButtonsPage'
import { useTheme } from './hooks/useTheme'
import ChartPage from './pages/ChartPage'
import { useEffect } from 'react'
import Layout from './layout'

/**
 * The main function of the app which has layout and routes deifned in it.
 */
const Main = () => {
  const theme = useTheme()

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/chart" replace />} />
        <Route path="/chart" element={<ChartPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/buttons" element={<ButtonsPage />} />
        <Route path="*" element={<Navigate to="/chart" replace />} />
      </Routes>
    </Layout>
  )
}

export default Main
