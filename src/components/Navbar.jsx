import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Navbar.css'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    setDropdownOpen(false)
    navigate('/')
  }

  return (
    <nav className="navbar">
      <Link to="/" className="logo">⚡ Echo</Link>

      <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
        <NavLink to="/" end onClick={() => setMenuOpen(false)}>Ride</NavLink>
        <NavLink to="/book" onClick={() => setMenuOpen(false)}>Book</NavLink>
        <NavLink to="/dashboard" onClick={() => setMenuOpen(false)}>Dashboard</NavLink>
        <a href="#" onClick={() => setMenuOpen(false)}>About</a>
      </div>

      <div className="nav-actions">
        {user ? (
          <div className="user-menu">
            <button
              className="user-avatar-btn"
              onClick={() => setDropdownOpen(!dropdownOpen)}
              aria-label="User menu"
            >
              <span className="user-avatar">{user.avatar}</span>
              <span className="user-name">{user.name}</span>
              <span className="user-chevron">{dropdownOpen ? '▲' : '▼'}</span>
            </button>
            {dropdownOpen && (
              <div className="user-dropdown">
                <div className="dropdown-info">
                  <div className="dropdown-name">{user.name}</div>
                  <div className="dropdown-email">{user.email}</div>
                </div>
                <div className="dropdown-divider" />
                <Link to="/dashboard" className="dropdown-item" onClick={() => setDropdownOpen(false)}>
                  📊 Dashboard
                </Link>
                <Link to="/book" className="dropdown-item" onClick={() => setDropdownOpen(false)}>
                  🚗 Book a Ride
                </Link>
                <div className="dropdown-divider" />
                <button className="dropdown-item logout" onClick={handleLogout}>
                  🚪 Log out
                </button>
              </div>
            )}
          </div>
        ) : (
          <>
            <Link to="/login" className="nav-login">Log in</Link>
            <Link to="/signup" className="nav-signup">Sign up</Link>
          </>
        )}
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>
    </nav>
  )
}
