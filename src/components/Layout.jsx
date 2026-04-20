import React from 'react'
import { Outlet, NavLink, useLocation } from 'react-router-dom'
import { useAuth } from '../AuthContext'
import { LogIn, Menu, X, Zap } from 'lucide-react'
import { useGoogleLogin } from '@react-oauth/google'

export default function Layout() {
  const { user, login, logout } = useAuth()
  const [scrolled, setScrolled] = React.useState(false)
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const location = useLocation()

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on route change
  React.useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  const googleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
          headers: { Authorization: `Bearer ${tokenResponse.access_token}` },
        })
        const profile = await res.json()
        login({
          name: profile.name,
          email: profile.email,
          picture: profile.picture,
        })
      } catch (err) {
        console.error('Google login error:', err)
      }
    },
    onError: () => console.log('Login Failed'),
  })

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/map', label: 'Live Map' },
    { to: '/queue', label: 'Features' },
    { to: '/ticket', label: 'About' },
  ]

  return (
    <>
      <header className={`sf-navbar ${scrolled ? 'scrolled' : ''}`}>
        <NavLink to="/" className="navbar-brand">
          <div className="brand-icon">
            <Zap size={18} color="#fff" />
          </div>
          <span>Stadium <span className="brand-accent">Flow</span></span>
        </NavLink>

        <nav className="navbar-center">
          {navLinks.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="navbar-right">
          {user ? (
            <>
              <img
                src={user.picture || `https://ui-avatars.com/api/?name=${user.name}&background=0a0e17&color=00c2ff&size=34`}
                alt={user.name}
                className="navbar-avatar"
                title={user.name}
                onClick={logout}
              />
            </>
          ) : (
            <button className="btn-signin" onClick={() => googleLogin()}>
              <LogIn size={16} />
              <span>Sign In</span>
            </button>
          )}
          <button className="btn-demo">
            <Zap size={14} />
            Request Demo
          </button>
          <button className="mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div style={{
          position: 'fixed', top: 64, left: 0, right: 0, bottom: 0,
          background: 'rgba(10, 14, 23, 0.95)', backdropFilter: 'blur(20px)',
          zIndex: 999, padding: '24px',
          display: 'flex', flexDirection: 'column', gap: '8px',
          animation: 'heroFadeIn 0.3s ease'
        }}>
          {navLinks.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              style={{ fontSize: 18, padding: '14px 20px' }}
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      )}

      <div className="sf-main">
        <Outlet />
      </div>
    </>
  )
}
