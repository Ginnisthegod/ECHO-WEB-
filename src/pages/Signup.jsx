import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Auth.css'

export default function Signup() {
  const { signup } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    if (!form.name || !form.email || !form.password || !form.confirm) {
      setError('Please fill in all fields.')
      return
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }
    if (form.password !== form.confirm) {
      setError('Passwords do not match.')
      return
    }
    setLoading(true)
    setTimeout(() => {
      signup({ name: form.name, email: form.email })
      navigate('/dashboard')
    }, 1000)
  }

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <Link to="/" className="auth-logo">⚡ Echo</Link>
        <h2>Create your account</h2>
        <p className="auth-sub">Start riding clean and electric today</p>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-field">
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Amara Okafor"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>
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
              placeholder="Min. 6 characters"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
          </div>
          <div className="auth-field">
            <label>Confirm Password</label>
            <input
              type="password"
              placeholder="Repeat your password"
              value={form.confirm}
              onChange={(e) => setForm({ ...form, confirm: e.target.value })}
              required
            />
          </div>

          <p className="auth-terms">
            By signing up you agree to Echo's <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.
          </p>

          <button className="auth-btn" type="submit" disabled={loading}>
            {loading ? <span className="auth-spinner" /> : 'Create Account'}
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
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </div>

      <div className="auth-visual">
        <div className="auth-visual-content">
          <h3>Join the Echo movement</h3>
          <p>Clean rides, zero emissions, and rewards on every trip.</p>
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
