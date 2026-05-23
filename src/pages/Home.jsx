import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import heroImg from '../assets/image1.jpg'
import './Home.css'

const features = [
  { icon: '⚡', title: '100% Electric', desc: 'Every ride powered by clean energy' },
  { icon: '🌿', title: 'Zero Emissions', desc: 'Reduce your carbon footprint every trip' },
  { icon: '📍', title: 'Live Tracking', desc: 'Track your driver in real time on the map' },
  { icon: '💳', title: 'Easy Payments', desc: 'Pay seamlessly in-app, no cash needed' },
  { icon: '🛡️', title: 'Safe Rides', desc: 'Verified drivers and in-app SOS button' },
  { icon: '🕐', title: 'Schedule Ahead', desc: 'Reserve your ride for now or later' },
]

const steps = [
  { num: '01', title: 'Enter your destination', desc: 'Type your pickup and drop-off location in seconds.' },
  { num: '02', title: 'Choose your ride', desc: 'Pick Standard, Premium, or XL — see the price upfront.' },
  { num: '03', title: 'Get matched instantly', desc: 'A verified Echo driver is assigned to you in under 2 minutes.' },
  { num: '04', title: 'Ride & rate', desc: 'Enjoy a clean EV ride and rate your experience after.' },
]

const testimonials = [
  { name: 'Amara O.', city: 'Lagos', text: "Echo is smoother than any ride app I've used. The EV experience is next level.", rating: 5 },
  { name: 'Chidi N.', city: 'Abuja', text: "Prices are fair, drivers are professional, and I love knowing I'm not polluting.", rating: 5 },
  { name: 'Fatima B.', city: 'Port Harcourt', text: 'Booked a ride in 30 seconds. Driver arrived in 3 minutes. Absolutely brilliant.', rating: 5 },
]

const rideOptions = [
  {
    id: 'wait',
    label: 'Wait & Save',
    icon: '🚗',
    badge: '🕐',
    tags: ['💰 Budget-friendly', '👤 Private'],
    price: 'From ₦600',
    desc: 'Save more by waiting a bit longer',
  },
  {
    id: 'standard',
    label: 'Standard EV',
    icon: '🚙',
    badge: null,
    tags: ['⚡ Efficient', '👤 Private'],
    price: 'From ₦800',
    desc: 'Reliable everyday electric rides',
  },
  {
    id: 'priority',
    label: 'Priority Pickup',
    icon: '🚗',
    badge: '⚡',
    tags: ['⚡ Efficient', '👤 Private'],
    price: 'From ₦1,000',
    desc: 'Get picked up faster, guaranteed',
    highlight: true,
  },
  {
    id: 'premium',
    label: 'Extra Comfort',
    icon: '🚙',
    badge: '✨',
    tags: ['🚗 Nicer cars', '⭐ Top drivers'],
    price: 'From ₦1,400',
    desc: 'Premium EVs with top-rated drivers',
  },
  {
    id: 'xl',
    label: 'XL EV',
    icon: '🚐',
    badge: null,
    tags: ['🚐 Spacious SUVs', '👥 Room for up to 6'],
    price: 'From ₦2,000',
    desc: 'Space for groups and extra luggage',
  },
]

export default function Home() {
  const navigate = useNavigate()
  const [pickup, setPickup] = useState('')
  const [dropoff, setDropoff] = useState('')
  const carouselRef = useRef(null)
  const scroll = (dir) => {
    carouselRef.current.scrollBy({ left: dir * 300, behavior: 'smooth' })
  }

  const handleSeePrice = () => {
    if (pickup && dropoff) navigate('/book')
  }

  return (
    <>
      <div className="ride-subnav">
        <span className="subnav-title">Ride</span>
        <div className="subnav-links">
          <a href="#" onClick={(e) => { e.preventDefault(); navigate('/request') }}>Request a ride</a>
          <a href="#" onClick={(e) => { e.preventDefault(); navigate('/reserve') }}>Reserve a ride</a>
          <a href="#" onClick={(e) => { e.preventDefault(); navigate('/fares') }}>Current Fare</a>
          <a href="#" onClick={(e) => { e.preventDefault(); navigate('/book') }}>Explore ride options</a>
          <a href="#" onClick={(e) => { e.preventDefault(); navigate('/reserve') }}>Airport rides</a>
        </div>
      </div>

      <section className="hero" style={{ backgroundImage: `url(${heroImg})` }}>
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="hero-left">
            <p className="hero-location">📍 Lagos, NG <span className="change-city">Change city</span></p>
            <h1>Request a ride for<br />now or later</h1>
            <p className="hero-sub">Clean, quiet, electric rides at your fingertips. Book in seconds.</p>
          </div>

          <div className="booking-card">
            <button className="pickup-time">🕐 Pickup now ▾</button>
            <div className="input-group">
              <span className="dot dot-circle" />
              <input
                placeholder="Pickup location"
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
              />
              <span className="locate-icon" title="Use my location">◎</span>
            </div>
            <div className="divider-line" />
            <div className="input-group">
              <span className="dot dot-square" />
              <input
                placeholder="Dropoff location"
                value={dropoff}
                onChange={(e) => setDropoff(e.target.value)}
              />
            </div>
            <button
              className={`see-prices-btn ${pickup && dropoff ? 'active' : ''}`}
              onClick={handleSeePrice}
            >
              Current Fare
            </button>
          </div>
        </div>

        <div className="driver-card">
          <div className="driver-avatar">👨‍✈️</div>
          <div>
            <div className="driver-name">Emeka A.</div>
            <div className="driver-rating">⭐ 4.97 · 2 min away</div>
          </div>
        </div>
      </section>

      <div className="stats-bar">
        <div className="stat-item"><strong>50,000+</strong><span>Rides Completed</span></div>
        <div className="stat-divider" />
        <div className="stat-item"><strong>12 Cities</strong><span>Across Nigeria</span></div>
        <div className="stat-divider" />
        <div className="stat-item"><strong>2,000+</strong><span>Verified Drivers</span></div>
        <div className="stat-divider" />
        <div className="stat-item"><strong>4.9 ⭐</strong><span>Average Rating</span></div>
      </div>

      <section className="features">
        <h2>Why riders choose Echo</h2>
        <p className="section-sub">We built Echo to be better — cleaner, safer, and smarter than the rest.</p>
        <div className="features-grid">
          {features.map((f) => (
            <div className="feature-card" key={f.title}>
              <div className="icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="how-it-works">
        <h2>How Echo works</h2>
        <p className="section-sub">From tap to destination in four simple steps.</p>
        <div className="steps-grid">
          {steps.map((s) => (
            <div className="step-card" key={s.num}>
              <div className="step-num">{s.num}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="perks-section">
        <div className="perks-left">
          <p className="perks-label">Ride with Echo</p>
          <h2>A few quick taps,<br />one great trip</h2>
          <p className="perks-sub">No matter your destination, we'll get you there clean and on time.</p>
          <ul className="perks-list">
            <li><span className="perk-icon">🚗</span><strong>Get a reliable ride in minutes</strong></li>
            <li><span className="perk-icon">📅</span><strong>Schedule your ride in advance</strong></li>
            <li><span className="perk-icon">🌟</span><strong>Earn rewards on every ride</strong></li>
            <li><span className="perk-icon">⚡</span><strong>100% electric, zero emissions</strong></li>
          </ul>
          <div className="perks-actions">
            <button className="perks-cta" onClick={() => navigate('/book')}>Book a ride</button>
            <a href="#" className="perks-link">Learn more about Echo →</a>
          </div>
        </div>
        <div className="perks-right">
          <div className="perks-phone">
            <div className="phone-header">
              <span>9:32</span>
              <span>Lagos, NG → Victoria Island</span>
            </div>
            <div className="phone-rides">
              {rideOptions.map((r) => (
                <div className={`phone-ride-row ${r.highlight ? 'selected' : ''}`} key={r.id}>
                  <span className="phone-ride-icon">{r.icon}</span>
                  <div className="phone-ride-info">
                    <span className="phone-ride-label">{r.label}</span>
                    <span className="phone-ride-eta">in 2 min</span>
                  </div>
                  <span className="phone-ride-price">{r.price}</span>
                </div>
              ))}
            </div>
            <button className="phone-select-btn">Select Standard EV</button>
          </div>
        </div>
      </section>

      <section className="ride-options">
        <div className="ride-options-header">
          <div>
            <h2>How you get there is up to you</h2>
            <p className="section-sub" style={{textAlign:'left', marginBottom: 0}}>Choose a ride that suits your mood and budget.</p>
          </div>
          <div className="carousel-arrows">
            <button className="arrow-btn" onClick={() => scroll(-1)}>←</button>
            <button className="arrow-btn active" onClick={() => scroll(1)}>→</button>
          </div>
        </div>
        <div className="options-carousel" ref={carouselRef}>
          {rideOptions.map((r) => (
            <div className={`option-card ${r.highlight ? 'featured' : ''}`} key={r.id} onClick={() => navigate('/book')}>
              {r.highlight && <div className="option-badge">Most Popular</div>}
              <div className="option-car-icon">{r.icon}{r.badge && <span className="car-badge">{r.badge}</span>}</div>
              <h3>{r.label}</h3>
              <p>{r.desc}</p>
              <ul className="option-tags">
                {r.tags.map((t) => <li key={t}>{t}</li>)}
              </ul>
              <div className="option-price">{r.price}</div>
            </div>
          ))}
        </div>
        <p className="options-note">*Availability of ride types varies by city.</p>
      </section>

      <section className="testimonials">
        <h2>What riders are saying</h2>
        <div className="testimonials-grid">
          {testimonials.map((t) => (
            <div className="testimonial-card" key={t.name}>
              <div className="stars">{'⭐'.repeat(t.rating)}</div>
              <p>"{t.text}"</p>
              <div className="testimonial-author">
                <div className="author-avatar">{t.name[0]}</div>
                <div><strong>{t.name}</strong><span>{t.city}</span></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to ride the future?</h2>
        <p>Join thousands of riders already using Echo across Nigeria.</p>
        <div className="cta-buttons">
          <button className="cta-primary" onClick={() => navigate('/book')}>Book a Ride Now</button>
          <button className="cta-secondary" onClick={() => navigate('/signup')}>Sign Up Free</button>
        </div>
      </section>
    </>
  )
}
