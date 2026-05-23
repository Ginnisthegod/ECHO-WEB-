import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Auth.css'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    if (!form.email || !form.password) {
      setError('Please fill in all fields.')
      return
    }
    setLoading(true)
    setTimeout(() => {
      login({ email: form.email })
      navigate('/dashboard')
    }, 1000)
  }

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <Link to="/" className="auth-logo">⚡ Echo</Link>
        <h2>Welcome back</h2>
        <p className="auth-sub">Log in to your Echo account</p>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-field">
            <label>Email address</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>
          <div className="auth-field">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
            <a href="#" className="forgot-link">Forgot password?</a>
          </div>

          <button className="auth-btn" type="submit" disabled={loading}>
            {loading ? <span className="auth-spinner" /> : 'Log in'}
          </button>
        </form>

        <div className="auth-divider"><span>or</span></div>

        <button className="auth-social-btn">
          <span>🌐</span> Continue with Google
        </button>
        <button className="auth-social-btn">
          <span>📱</span> Continue with Phone
        </button>

        <p className="auth-switch">
          Don't have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>

      <div className="auth-visual">
        <div className="auth-visual-content">
          <h3>Your next ride is one tap away</h3>
          <p>Join 50,000+ riders already using Echo across Nigeria.</p>
          <div className="auth-perks">
            <div className="auth-perk">⚡ 100% Electric rides</div>
            <div className="auth-perk">🛡️ Verified drivers</div>
            <div className="auth-perk">🌟 Earn rewards every trip</div>
            <div className="auth-perk">📍 Real-time tracking</div>
          </div>
        </div>
      </div>
    </div>
  )
}
