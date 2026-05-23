import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './RequestRide.css'

const rideTypes = [
  { id: 'wait', label: 'Wait & Save', icon: '🚗', price: 600, eta: '10 min', tags: ['Budget-friendly', 'Private'] },
  { id: 'standard', label: 'Standard EV', icon: '🚗', price: 800, eta: '3 min', tags: ['Efficient', 'Private'] },
  { id: 'priority', label: 'Priority Pickup', icon: '🚗', price: 1000, eta: '2 min', tags: ['Fastest', 'Private'], popular: true },
  { id: 'premium', label: 'Extra Comfort', icon: '🚙', price: 1400, eta: '5 min', tags: ['Nicer cars', 'Top drivers'] },
  { id: 'xl', label: 'XL EV', icon: '🚐', price: 2000, eta: '7 min', tags: ['Spacious', 'Up to 6'] },
]

const drivers = [
  { name: 'Emeka A.', rating: '4.97', plate: 'LAG-234-EV', eta: '2 min', trips: 1240 },
  { name: 'Tunde B.', rating: '4.95', plate: 'ABJ-112-EV', eta: '4 min', trips: 980 },
  { name: 'Ngozi C.', rating: '4.98', plate: 'LAG-567-EV', eta: '3 min', trips: 2100 },
]

export default function RequestRide() {
  const navigate = useNavigate()
  const [pickup, setPickup] = useState('')
  const [dropoff, setDropoff] = useState('')
  const [selectedType, setSelectedType] = useState('standard')
  const [step, setStep] = useState('form') // form | searching | matched | riding
  const [driver, setDriver] = useState(null)
  const [sos, setSos] = useState(false)

  const selected = rideTypes.find(r => r.id === selectedType)

  const handleRequest = () => {
    if (!pickup || !dropoff) return
    setStep('searching')
    setTimeout(() => {
      setDriver(drivers[Math.floor(Math.random() * drivers.length)])
      setStep('matched')
    }, 2500)
  }

  const handleCancel = () => {
    setStep('form')
    setDriver(null)
    setSos(false)
  }

  const handleStartRide = () => setStep('riding')

  return (
    <div className="rr-wrapper">
      {/* Map Placeholder */}
      <div className="rr-map">
        <div className="map-inner">
          <div className="map-grid" />
          <div className="map-label">🗺️ Live Map</div>
          {step === 'matched' || step === 'riding' ? (
            <>
              <div className="map-driver-dot" />
              <div className="map-route-line" />
              <div className="map-you-dot" />
            </>
          ) : null}
        </div>
      </div>

      {/* Panel */}
      <div className="rr-panel">

        {step === 'form' && (
          <>
            <h2>Request a Ride</h2>
            <p className="rr-sub">Get matched with a driver in minutes.</p>

            <div className="rr-inputs">
              <div className="rr-input-row">
                <span className="rr-dot blue" />
                <input
                  placeholder="Pickup location"
                  value={pickup}
                  onChange={e => setPickup(e.target.value)}
                />
                <span className="rr-locate">◎</span>
              </div>
              <div className="rr-connector" />
              <div className="rr-input-row">
                <span className="rr-dot black" />
                <input
                  placeholder="Dropoff location"
                  value={dropoff}
                  onChange={e => setDropoff(e.target.value)}
                />
              </div>
            </div>

            <div className="rr-types">
              {rideTypes.map(r => (
                <div
                  key={r.id}
                  className={`rr-type-card ${selectedType === r.id ? 'selected' : ''}`}
                  onClick={() => setSelectedType(r.id)}
                >
                  {r.popular && <span className="rr-popular">Popular</span>}
                  <div className="rr-type-top">
                    <span className="rr-type-icon">{r.icon}</span>
                    <div className="rr-type-info">
                      <div className="rr-type-label">{r.label}</div>
                      <div className="rr-type-tags">{r.tags.join(' · ')}</div>
                    </div>
                    <div className="rr-type-right">
                      <div className="rr-type-price">₦{r.price.toLocaleString()}</div>
                      <div className="rr-type-eta">{r.eta}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              className={`rr-btn ${pickup && dropoff ? 'active' : ''}`}
              onClick={handleRequest}
              disabled={!pickup || !dropoff}
            >
              Request {selected?.label}
            </button>
          </>
        )}

        {step === 'searching' && (
          <div className="rr-searching">
            <div className="rr-pulse">
              <div className="pulse-ring" />
              <div className="pulse-ring delay" />
              <span className="pulse-icon">🚗</span>
            </div>
            <h3>Finding your driver...</h3>
            <p>Matching you with the nearest Echo EV</p>
            <button className="rr-cancel-btn" onClick={handleCancel}>Cancel</button>
          </div>
        )}

        {step === 'matched' && driver && (
          <div className="rr-matched">
            <div className="rr-matched-header">
              <div className="rr-matched-badge">✅ Driver Found!</div>
              <div className="rr-eta-pill">🕐 {driver.eta}</div>
            </div>
            <div className="rr-driver-card">
              <div className="rr-driver-avatar">👨✈️</div>
              <div className="rr-driver-info">
                <div className="rr-driver-name">{driver.name}</div>
                <div className="rr-driver-meta">⭐ {driver.rating} · {driver.trips.toLocaleString()} trips</div>
                <div className="rr-driver-plate">{driver.plate}</div>
              </div>
              <button className="rr-call-btn">📞</button>
            </div>
            <div className="rr-trip-info">
              <div className="rr-trip-row"><span className="rr-dot blue sm" />{pickup}</div>
              <div className="rr-trip-line" />
              <div className="rr-trip-row"><span className="rr-dot black sm" />{dropoff}</div>
            </div>
            <div className="rr-fare-row">
              <span>Estimated fare</span>
              <strong>₦{(selected.price + 200).toLocaleString()} – ₦{(selected.price + 600).toLocaleString()}</strong>
            </div>
            <div className="rr-matched-actions">
              <button className="rr-btn active" onClick={handleStartRide}>Start Ride</button>
              <button className="rr-cancel-btn" onClick={handleCancel}>Cancel Ride</button>
            </div>
          </div>
        )}

        {step === 'riding' && driver && (
          <div className="rr-riding">
            <div className="rr-riding-header">
              <div className="rr-riding-badge">🟢 Ride in Progress</div>
            </div>
            <div className="rr-driver-card">
              <div className="rr-driver-avatar">👨✈️</div>
              <div className="rr-driver-info">
                <div className="rr-driver-name">{driver.name}</div>
                <div className="rr-driver-meta">⭐ {driver.rating} · {driver.plate}</div>
              </div>
              <button className="rr-call-btn">📞</button>
            </div>
            <div className="rr-trip-info">
              <div className="rr-trip-row"><span className="rr-dot blue sm" />{pickup}</div>
              <div className="rr-trip-line" />
              <div className="rr-trip-row"><span className="rr-dot black sm" />{dropoff}</div>
            </div>
            <button
              className={`rr-sos-btn ${sos ? 'triggered' : ''}`}
              onClick={() => setSos(true)}
            >
              {sos ? '🚨 SOS Sent — Help is on the way' : '🆘 Emergency SOS'}
            </button>
            <button className="rr-btn active" onClick={() => navigate('/dashboard')}>
              View in Dashboard
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
