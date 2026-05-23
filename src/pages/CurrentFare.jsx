import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import './CurrentFare.css'

const rideTypes = [
  { id: 'wait', label: 'Wait & Save', icon: '🚗', basePrice: 600, perKm: 80, eta: '10 min', tags: ['Budget-friendly', 'Private'] },
  { id: 'standard', label: 'Standard EV', icon: '🚗', basePrice: 800, perKm: 110, eta: '3 min', tags: ['Efficient', 'Private'] },
  { id: 'priority', label: 'Priority Pickup', icon: '🚗', basePrice: 1000, perKm: 130, eta: '2 min', tags: ['Fastest', 'Private'], popular: true },
  { id: 'premium', label: 'Extra Comfort', icon: '🚙', basePrice: 1400, perKm: 160, eta: '5 min', tags: ['Nicer cars', 'Top drivers'] },
  { id: 'xl', label: 'XL EV', icon: '🚐', basePrice: 2000, perKm: 200, eta: '7 min', tags: ['Spacious', 'Up to 6'] },
]

const cities = ['Lagos', 'Abuja', 'Port Harcourt', 'Ibadan', 'Kano', 'Enugu']

export default function CurrentFare() {
  const navigate = useNavigate()
  const [distance, setDistance] = useState('')
  const [city, setCity] = useState('Lagos')
  const [selected, setSelected] = useState('standard')

  const fares = useMemo(() => {
    const km = parseFloat(distance) || 0
    return rideTypes.map(r => ({
      ...r,
      fare: km > 0 ? Math.round(r.basePrice + r.perKm * km) : null,
    }))
  }, [distance])

  const selectedFare = fares.find(r => r.id === selected)

  return (
    <div className="cf-wrapper">
      <div className="cf-left">
        <h2>Current Fares</h2>
        <p className="cf-sub">Enter your trip distance to see live fare estimates for all ride types.</p>

        <div className="cf-inputs">
          <div className="cf-field">
            <label>City</label>
            <div className="cf-input-wrap">
              <span>📍</span>
              <select value={city} onChange={e => setCity(e.target.value)}>
                {cities.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <div className="cf-field">
            <label>Estimated Distance (km)</label>
            <div className="cf-input-wrap">
              <span>📏</span>
              <input
                type="number"
                min="0"
                max="200"
                placeholder="e.g. 5"
                value={distance}
                onChange={e => setDistance(e.target.value)}
              />
              <span className="cf-unit">km</span>
            </div>
          </div>
        </div>

        {distance && (
          <div className="cf-distance-info">
            <span>📍 {city}</span>
            <span>·</span>
            <span>{distance} km trip</span>
          </div>
        )}

        <div className="cf-fare-list">
          {fares.map(r => (
            <div
              key={r.id}
              className={`cf-fare-card ${selected === r.id ? 'selected' : ''}`}
              onClick={() => setSelected(r.id)}
            >
              {r.popular && <span className="cf-popular">Most Popular</span>}
              <div className="cf-fare-top">
                <span className="cf-fare-icon">{r.icon}</span>
                <div className="cf-fare-info">
                  <div className="cf-fare-label">{r.label}</div>
                  <div className="cf-fare-tags">{r.tags.join(' · ')}</div>
                </div>
                <div className="cf-fare-right">
                  <div className="cf-fare-price">
                    {r.fare !== null
                      ? `₦${r.fare.toLocaleString()}`
                      : `From ₦${r.basePrice.toLocaleString()}`}
                  </div>
                  <div className="cf-fare-eta">{r.eta}</div>
                </div>
              </div>
              <div className="cf-fare-breakdown">
                <span>Base ₦{r.basePrice.toLocaleString()}</span>
                <span>+</span>
                <span>₦{r.perKm}/km</span>
                {r.fare !== null && (
                  <>
                    <span>=</span>
                    <span className="cf-total">₦{r.fare.toLocaleString()}</span>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>

        <p className="cf-note">* Fares are estimates. Final price may vary with traffic and demand.</p>
      </div>

      <div className="cf-right">
        <div className="cf-summary-card">
          <div className="cf-summary-header">
            <h3>Fare Summary</h3>
            <span className="cf-city-badge">📍 {city}</span>
          </div>

          <div className="cf-selected-ride">
            <span className="cf-selected-icon">{selectedFare?.icon}</span>
            <div>
              <div className="cf-selected-label">{selectedFare?.label}</div>
              <div className="cf-selected-tags">{selectedFare?.tags.join(' · ')}</div>
            </div>
          </div>

          <div className="cf-breakdown-table">
            <div className="cf-breakdown-row">
              <span>Base fare</span>
              <span>₦{selectedFare?.basePrice.toLocaleString()}</span>
            </div>
            <div className="cf-breakdown-row">
              <span>Per km rate</span>
              <span>₦{selectedFare?.perKm}/km</span>
            </div>
            <div className="cf-breakdown-row">
              <span>Distance</span>
              <span>{distance ? `${distance} km` : '—'}</span>
            </div>
            <div className="cf-breakdown-row">
              <span>Distance charge</span>
              <span>{distance ? `₦${(selectedFare?.perKm * parseFloat(distance)).toLocaleString()}` : '—'}</span>
            </div>
            <div className="cf-breakdown-divider" />
            <div className="cf-breakdown-row total">
              <span>Estimated Total</span>
              <strong>
                {selectedFare?.fare !== null && distance
                  ? `₦${selectedFare.fare.toLocaleString()}`
                  : `From ₦${selectedFare?.basePrice.toLocaleString()}`}
              </strong>
            </div>
          </div>

          <div className="cf-eta-row">
            <span>⏱ Estimated pickup</span>
            <strong>{selectedFare?.eta}</strong>
          </div>

          <button className="cf-book-btn" onClick={() => navigate('/request')}>
            Book {selectedFare?.label} Now
          </button>
          <button className="cf-reserve-btn" onClick={() => navigate('/reserve')}>
            Schedule for Later
          </button>
        </div>

        <div className="cf-info-box">
          <h4>How fares are calculated</h4>
          <ul>
            <li>🚦 Base fare covers the first pickup cost</li>
            <li>📏 Per-km rate applies to the full trip distance</li>
            <li>⏰ Surge pricing may apply during peak hours</li>
            <li>💳 No hidden charges — what you see is what you pay</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
