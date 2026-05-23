import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './ReserveRide.css'

const rideTypes = [
  { id: 'standard', label: 'Standard EV', icon: '🚗', price: 800 },
  { id: 'priority', label: 'Priority Pickup', icon: '🚗', price: 1000 },
  { id: 'premium', label: 'Extra Comfort', icon: '🚙', price: 1400 },
  { id: 'xl', label: 'XL EV', icon: '🚐', price: 2000 },
]

const today = new Date().toISOString().split('T')[0]

export default function ReserveRide() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    pickup: '',
    dropoff: '',
    date: '',
    time: '',
    type: 'standard',
    passengers: '1',
    notes: '',
  })
  const [reserved, setReserved] = useState(false)

  const selected = rideTypes.find(r => r.id === form.type)
  const isValid = form.pickup && form.dropoff && form.date && form.time

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!isValid) return
    setReserved(true)
  }

  if (reserved) {
    return (
      <div className="rv-wrapper">
        <div className="rv-confirmed">
          <div className="rv-confirmed-icon">📅</div>
          <h2>Ride Reserved!</h2>
          <p className="rv-confirmed-sub">Your Echo EV is scheduled and confirmed.</p>
          <div className="rv-summary">
            <div className="rv-summary-row"><span>📍 Pickup</span><strong>{form.pickup}</strong></div>
            <div className="rv-summary-row"><span>🏁 Dropoff</span><strong>{form.dropoff}</strong></div>
            <div className="rv-summary-row"><span>📅 Date</span><strong>{form.date}</strong></div>
            <div className="rv-summary-row"><span>🕐 Time</span><strong>{form.time}</strong></div>
            <div className="rv-summary-row"><span>🚗 Ride</span><strong>{selected?.label}</strong></div>
            <div className="rv-summary-row"><span>👥 Passengers</span><strong>{form.passengers}</strong></div>
            <div className="rv-summary-row highlight"><span>💳 Est. Fare</span><strong>₦{(selected.price + 300).toLocaleString()}</strong></div>
          </div>
          <div className="rv-confirmed-note">
            📲 You'll receive a reminder 30 minutes before your ride.
          </div>
          <div className="rv-confirmed-actions">
            <button className="rv-btn primary" onClick={() => navigate('/dashboard')}>View in Dashboard</button>
            <button className="rv-btn outline" onClick={() => setReserved(false)}>Reserve Another</button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="rv-wrapper">
      <div className="rv-card">
        <div className="rv-header">
          <div>
            <h2>Reserve a Ride</h2>
            <p className="rv-sub">Schedule your Echo EV ride in advance — no surprises.</p>
          </div>
          <div className="rv-header-icon">📅</div>
        </div>

        <form onSubmit={handleSubmit} className="rv-form">
          <div className="rv-section-label">Trip Details</div>

          <div className="rv-field-group">
            <div className="rv-field">
              <label>Pickup Location</label>
              <div className="rv-input-wrap">
                <span className="rv-dot blue" />
                <input
                  placeholder="Enter pickup address"
                  value={form.pickup}
                  onChange={e => setForm({ ...form, pickup: e.target.value })}
                  required
                />
              </div>
            </div>
            <div className="rv-field">
              <label>Dropoff Location</label>
              <div className="rv-input-wrap">
                <span className="rv-dot black" />
                <input
                  placeholder="Enter destination"
                  value={form.dropoff}
                  onChange={e => setForm({ ...form, dropoff: e.target.value })}
                  required
                />
              </div>
            </div>
          </div>

          <div className="rv-section-label">Schedule</div>

          <div className="rv-row">
            <div className="rv-field">
              <label>Date</label>
              <div className="rv-input-wrap">
                <span>📅</span>
                <input
                  type="date"
                  min={today}
                  value={form.date}
                  onChange={e => setForm({ ...form, date: e.target.value })}
                  required
                />
              </div>
            </div>
            <div className="rv-field">
              <label>Time</label>
              <div className="rv-input-wrap">
                <span>🕐</span>
                <input
                  type="time"
                  value={form.time}
                  onChange={e => setForm({ ...form, time: e.target.value })}
                  required
                />
              </div>
            </div>
          </div>

          <div className="rv-section-label">Ride Preferences</div>

          <div className="rv-types">
            {rideTypes.map(r => (
              <div
                key={r.id}
                className={`rv-type-card ${form.type === r.id ? 'selected' : ''}`}
                onClick={() => setForm({ ...form, type: r.id })}
              >
                <span className="rv-type-icon">{r.icon}</span>
                <div className="rv-type-info">
                  <div className="rv-type-label">{r.label}</div>
                  <div className="rv-type-price">From ₦{r.price.toLocaleString()}</div>
                </div>
                {form.type === r.id && <span className="rv-check">✓</span>}
              </div>
            ))}
          </div>

          <div className="rv-row">
            <div className="rv-field">
              <label>Passengers</label>
              <div className="rv-input-wrap">
                <span>👥</span>
                <select
                  value={form.passengers}
                  onChange={e => setForm({ ...form, passengers: e.target.value })}
                >
                  {[1,2,3,4,5,6].map(n => (
                    <option key={n} value={n}>{n} passenger{n > 1 ? 's' : ''}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="rv-field">
            <label>Special Instructions <span className="rv-optional">(optional)</span></label>
            <textarea
              placeholder="e.g. I have luggage, please call on arrival..."
              value={form.notes}
              onChange={e => setForm({ ...form, notes: e.target.value })}
              rows={3}
            />
          </div>

          {isValid && (
            <div className="rv-estimate">
              <span>Estimated fare for {selected?.label}</span>
              <strong>₦{(selected.price + 200).toLocaleString()} – ₦{(selected.price + 500).toLocaleString()}</strong>
            </div>
          )}

          <button className={`rv-submit ${isValid ? 'active' : ''}`} type="submit" disabled={!isValid}>
            Confirm Reservation
          </button>
        </form>
      </div>

      <div className="rv-info-panel">
        <h3>Why reserve in advance?</h3>
        <div className="rv-info-cards">
          <div className="rv-info-card">
            <div className="rv-info-icon">⏰</div>
            <div>
              <div className="rv-info-title">Guaranteed pickup</div>
              <div className="rv-info-desc">Your driver is assigned ahead of time — no waiting.</div>
            </div>
          </div>
          <div className="rv-info-card">
            <div className="rv-info-icon">💰</div>
            <div>
              <div className="rv-info-title">Fixed pricing</div>
              <div className="rv-info-desc">No surge pricing on reserved rides.</div>
            </div>
          </div>
          <div className="rv-info-card">
            <div className="rv-info-icon">📲</div>
            <div>
              <div className="rv-info-title">Reminder alerts</div>
              <div className="rv-info-desc">Get notified 30 minutes before your ride.</div>
            </div>
          </div>
          <div className="rv-info-card">
            <div className="rv-info-icon">✈️</div>
            <div>
              <div className="rv-info-title">Perfect for airports</div>
              <div className="rv-info-desc">Never miss a flight — schedule your airport ride now.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
