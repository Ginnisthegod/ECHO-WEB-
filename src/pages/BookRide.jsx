import { useState, useMemo } from 'react'
import './BookRide.css'

const rideTypes = [
  { id: 'wait', label: 'Wait & Save', icon: '🚗', desc: '1–4 passengers · Save more', basePrice: 600, eta: '10 min' },
  { id: 'standard', label: 'Standard EV', icon: '🚗', desc: '1–4 passengers', basePrice: 800, eta: '3 min' },
  { id: 'priority', label: 'Priority Pickup', icon: '🚗', desc: '1–4 passengers · Fastest', basePrice: 1000, eta: '2 min' },
  { id: 'premium', label: 'Extra Comfort', icon: '🚙', desc: '1–4 passengers · Luxury', basePrice: 1400, eta: '5 min' },
  { id: 'xl', label: 'XL EV', icon: '🚐', desc: '1–6 passengers', basePrice: 2000, eta: '7 min' },
]

const drivers = [
  { name: 'Emeka A.', rating: '4.97', plate: 'LAG-234-EV', eta: '2 min' },
  { name: 'Tunde B.', rating: '4.95', plate: 'ABJ-112-EV', eta: '4 min' },
  { name: 'Ngozi C.', rating: '4.98', plate: 'LAG-567-EV', eta: '3 min' },
]

export default function BookRide() {
  const [form, setForm] = useState({ pickup: '', dropoff: '', type: 'standard' })
  const [step, setStep] = useState('form')
  const [driver, setDriver] = useState(null)
  const [confirmedFare, setConfirmedFare] = useState(0)

  const selectedRide = rideTypes.find((r) => r.id === form.type)

  const fareRange = useMemo(() => {
    if (!selectedRide) return null
    return {
      low: selectedRide.basePrice + 200,
      high: selectedRide.basePrice + 600,
    }
  }, [selectedRide])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.pickup || !form.dropoff) return
    const fare = selectedRide.basePrice + Math.floor(Math.random() * 400) + 200
    setConfirmedFare(fare)
    setStep('loading')
    setTimeout(() => {
      setDriver(drivers[Math.floor(Math.random() * drivers.length)])
      setStep('confirmed')
    }, 2000)
  }

  const handleReset = () => {
    setForm({ pickup: '', dropoff: '', type: 'standard' })
    setStep('form')
    setDriver(null)
    setConfirmedFare(0)
  }

  if (step === 'loading') {
    return (
      <div className="book-page-wrapper">
        <div className="book-page">
          <div className="loading-state">
            <div className="spinner" />
            <h3>Finding your driver...</h3>
            <p>Matching you with the nearest Echo EV</p>
          </div>
        </div>
      </div>
    )
  }

  if (step === 'confirmed') {
    return (
      <div className="book-page-wrapper">
        <div className="book-page">
          <div className="confirmed-state">
            <div className="confirmed-icon">✅</div>
            <h2>Ride Confirmed!</h2>
            <p className="confirmed-sub">Your Echo EV is on the way</p>
            <div className="driver-info-card">
              <div className="driver-big-avatar">👨✈️</div>
              <div className="driver-details">
                <div className="driver-big-name">{driver.name}</div>
                <div className="driver-big-rating">⭐ {driver.rating}</div>
                <div className="driver-plate">{driver.plate}</div>
              </div>
              <div className="driver-eta-badge">{driver.eta}</div>
            </div>
            <div className="trip-summary">
              <div className="trip-row">
                <span>📍 From</span><strong>{form.pickup}</strong>
              </div>
              <div className="trip-row">
                <span>🏁 To</span><strong>{form.dropoff}</strong>
              </div>
              <div className="trip-row">
                <span>🚗 Ride</span><strong>{selectedRide?.label}</strong>
              </div>
              <div className="trip-row fare-row">
                <span>💳 Est. Fare</span><strong>₦{confirmedFare.toLocaleString()}</strong>
              </div>
            </div>
            <button className="reset-btn" onClick={handleReset}>Book Another Ride</button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="book-page-wrapper">
      <div className="book-page">
        <h2>Book Your EV Ride</h2>
        <p className="book-sub">Fast, clean, and affordable rides across Nigeria.</p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Pickup Location</label>
            <div className="input-wrap">
              <span className="input-dot blue" />
              <input
                placeholder="Enter pickup address"
                value={form.pickup}
                onChange={(e) => setForm({ ...form, pickup: e.target.value })}
                required
              />
            </div>
          </div>
          <div className="form-group">
            <label>Drop-off Location</label>
            <div className="input-wrap">
              <span className="input-dot black" />
              <input
                placeholder="Enter destination"
                value={form.dropoff}
                onChange={(e) => setForm({ ...form, dropoff: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Choose Ride Type</label>
            <div className="ride-type-grid">
              {rideTypes.map((r) => (
                <div
                  key={r.id}
                  className={`ride-type-card ${form.type === r.id ? 'selected' : ''}`}
                  onClick={() => setForm({ ...form, type: r.id })}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && setForm({ ...form, type: r.id })}
                >
                  <div className="rt-icon">{r.icon}</div>
                  <div className="rt-info">
                    <div className="rt-label">{r.label}</div>
                    <div className="rt-desc">{r.desc}</div>
                  </div>
                  <div className="rt-right">
                    <div className="rt-price">From ₦{r.basePrice.toLocaleString()}</div>
                    <div className="rt-eta">{r.eta}</div>
                  </div>
                  {form.type === r.id && <span className="rt-check">✓</span>}
                </div>
              ))}
            </div>
          </div>

          {form.pickup && form.dropoff && fareRange && (
            <div className="fare-estimate">
              <div>
                <div className="fare-label">Estimated fare</div>
                <div className="fare-note">Final price may vary with traffic</div>
              </div>
              <strong>₦{fareRange.low.toLocaleString()} – ₦{fareRange.high.toLocaleString()}</strong>
            </div>
          )}

          <button className="submit-btn" type="submit">Confirm Ride</button>
        </form>
      </div>
    </div>
  )
}
