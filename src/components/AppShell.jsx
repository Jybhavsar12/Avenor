import { ToastViewport } from '@/components/ui/ToastViewport'
import { NavLink, Outlet } from 'react-router-dom'

const navigation = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'My bookings', to: '/dashboard' },
]

export function AppShell() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="container header-inner">
          <NavLink className="brand" to="/">
            <span className="brand-mark">A</span>
            <div className="brand-copy">
              <strong>Avenor</strong>
              <span>Easy home services for Brampton and the GTA.</span>
            </div>
          </NavLink>

          <nav className="main-nav" aria-label="Primary navigation">
            {navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink className="primary-button" to="/services">
              Find a service
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="site-main">
        <div className="container">
          <Outlet />
        </div>
      </main>

      <ToastViewport />

      <footer>
        <div className="container footer-inner">
          <div className="brand-copy">
            <strong>Avenor</strong>
            <span>Designed in Brampton, Ontario for easy and trusted local booking.</span>
          </div>

          <div className="footer-links">
            <span>Fast booking</span>
            <span>Verified professionals</span>
            <span>Elegant UX</span>
          </div>
        </div>
      </footer>
    </div>
  )
}