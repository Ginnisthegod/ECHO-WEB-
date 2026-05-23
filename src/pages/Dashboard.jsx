import { useState } from 'react'
import './Dashboard.css'

const rides = [
  { from: 'Victoria Island', to: 'Lekki Phase 1', date: 'Jul 10', fare: '₦1,200', type: 'Premium EV', rating: 5 },
  { from: 'Ikeja', to: 'Surulere', date: 'Jul 8', fare: '₦950', type: 'Standard EV', rating: 4 },
  { from: 'Ajah', to: 'Marina', date: 'Jul 5', fare: '₦1,800', type: 'XL EV', rating: 5 },
  { from: 'Yaba', to: 'Ikoyi', date: 'Jul 2', fare: '₦1,100', type: 'Standard EV', rating: 5 },
]

export default function Dashboard() {
  const [ratings, setRatings] = useState({})
  const [activeTab, setActiveTab] = useState('rides')

  const rate = (index, star) => setRatings((prev) => ({ ...prev, [index]: star }))

  return (
    <div className="dashboard">
      <div className="dash-header">
        <div>
          <h2>My Dashboard</h2>
          <p className="dash-sub">Welcome back, Rider 👋</p>
        </div>
        <div className="dash-avatar">R</div>
      </div>

      <div className="active-ride-card">
        <div className="active-badge">🟢 Active Ride</div>
        <div className="active-ride-info">
          <div className="active-driver">
            <span className="active-driver-avatar">👨✈️</span>
            <div>
              <div className="active-driver-name">Emeka A. · ⭐ 4.97</div>
              <div className="active-driver-plate">LAG-234-EV · 2 min away</div>
            </div>
          </div>
          <div className="active-route">
            <div className="active-stop"><span className="stop-dot blue" />Victoria Island</div>
            <div className="active-line" />
            <div className="active-stop"><span className="stop-dot black" />Lekki Phase 1</div>
          </div>
        </div>
        <button className="track-btn">Track Live 📍</button>
      </div>

      <div className="stats">
        <div className="stat-card">
          <div className="stat-icon">🚗</div>
          <div className="value">12</div>
          <div className="label">Total Rides</div>
          <div className="trend up">↑ 3 this week</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🌿</div>
          <div className="value">48kg</div>
          <div className="label">CO₂ Saved</div>
          <div className="trend up">↑ 8kg this month</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">💳</div>
          <div className="value">₦14,200</div>
          <div className="label">Total Spent</div>
          <div className="trend neutral">This month</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">⭐</div>
          <div className="value">4.9</div>
          <div className="label">Your Rating</div>
          <div className="trend up">Top rider</div>
        </div>
      </div>

      <div className="dash-tabs">
        <button className={activeTab === 'rides' ? 'tab active' : 'tab'} onClick={() => setActiveTab('rides')}>Recent Rides</button>
        <button className={activeTab === 'payments' ? 'tab active' : 'tab'} onClick={() => setActiveTab('payments')}>Payments</button>
        <button className={activeTab === 'rewards' ? 'tab active' : 'tab'} onClick={() => setActiveTab('rewards')}>Rewards</button>
      </div>

      {activeTab === 'rides' && (
        <div className="ride-history">
          {rides.map((r, i) => (
            <div className="ride-item" key={i}>
              <div className="ride-left">
                <div className="ride-route">
                  <span className="stop-dot blue sm" />
                  <span>{r.from}</span>
                </div>
                <div className="ride-connector" />
                <div className="ride-route">
                  <span className="stop-dot black sm" />
                  <span>{r.to}</span>
                </div>
                <div className="ride-meta-row">
                  <span className="ride-type-tag">{r.type}</span>
                  <span className="ride-date">{r.date}</span>
                </div>
              </div>
              <div className="ride-right">
                <div className="ride-fare">{r.fare}</div>
                <div className="ride-stars">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <span
                      key={s}
                      className={`star ${(ratings[i] ?? r.rating) >= s ? 'filled' : ''}`}
                      onClick={() => rate(i, s)}
                    >★</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'rewards' && (
        <div className="rewards-section">
          <div className="rewards-hero">
            <div className="rewards-points">🌟 1,240 pts</div>
            <div className="rewards-label">Echo Rewards Balance</div>
            <div className="rewards-tier">🥈 Silver Rider</div>
          </div>
          <div className="rewards-progress">
            <div className="rp-label">
              <span>Silver</span><span>Gold · 2,000 pts</span>
            </div>
            <div className="rp-bar"><div className="rp-fill" style={{ width: '62%' }} /></div>
            <p className="rp-note">760 more points to reach Gold status</p>
          </div>
          <div className="rewards-cards">
            <div className="reward-card">
              <div className="rc-icon">🎁</div>
              <div className="rc-info">
                <div className="rc-title">Free Ride Voucher</div>
                <div className="rc-desc">Redeem 500 pts for a free Standard ride</div>
              </div>
              <button className="rc-btn">Redeem</button>
            </div>
            <div className="reward-card">
              <div className="rc-icon">💸</div>
              <div className="rc-info">
                <div className="rc-title">₦500 Cashback</div>
                <div className="rc-desc">Redeem 300 pts for wallet credit</div>
              </div>
              <button className="rc-btn">Redeem</button>
            </div>
            <div className="reward-card">
              <div className="rc-icon">⚡</div>
              <div className="rc-info">
                <div className="rc-title">Priority Upgrade</div>
                <div className="rc-desc">Upgrade any ride to Priority for 200 pts</div>
              </div>
              <button className="rc-btn">Redeem</button>
            </div>
          </div>
        </div>
      )}
      {activeTab === 'payments' && (
        <div className="payments-section">
          <div className="payment-method">
            <span className="pm-icon">💳</span>
            <div>
              <div className="pm-label">Default Payment</div>
              <div className="pm-value">•••• •••• •••• 4242</div>
            </div>
            <button className="pm-change">Change</button>
          </div>
          <div className="payment-method">
            <span className="pm-icon">📱</span>
            <div>
              <div className="pm-label">Mobile Money</div>
              <div className="pm-value">+234 •••• ••• 890</div>
            </div>
            <button className="pm-change">Change</button>
          </div>
          <button className="add-payment">+ Add Payment Method</button>
        </div>
      )}
    </div>
  )
}
