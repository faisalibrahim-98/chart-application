import { NavLink } from 'react-router-dom'
import { useTheme } from './hooks/useTheme'
import './layout.css'

interface LayoutProps {
  children: React.ReactNode
}

/**
 * The main loayout of the application.
 *
 * @param {React.ReactNode} children - Child components which will be rendered inside this layout
 */
const Layout = ({ children }: LayoutProps) => {
  const theme = useTheme()

  const linkStyle = ({ isActive }: { isActive: boolean }) => ({
    color: isActive ? '#fff' : theme === 'dark' ? '#ddd' : '#222',
    background: isActive ? '#2563eb' : 'transparent'
  })

  return (
    <div className="container">
      <div className="header">
        <NavLink to="/chart" className="link-default" style={linkStyle}>
          Chart
        </NavLink>
        <NavLink to="/settings" className="link-default" style={linkStyle}>
          Settings
        </NavLink>
        <NavLink to="/buttons" className="link-default" style={linkStyle}>
          Buttons
        </NavLink>
      </div>

      <main className="main-content">{children}</main>
    </div>
  )
}
export default Layout
