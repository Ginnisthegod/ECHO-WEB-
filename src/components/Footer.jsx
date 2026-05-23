import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <div className="footer-logo">⚡ Echo</div>
          <p>Clean, quiet, electric rides across Nigeria. The future of urban mobility is here.</p>
          <div className="social-links">
            <a href="#" aria-label="Twitter">𝕏</a>
            <a href="#" aria-label="Instagram">📸</a>
            <a href="#" aria-label="Facebook">f</a>
          </div>
        </div>
        <div className="footer-links">
          <div className="footer-col">
            <h4>Ride</h4>
            <Link to="/book">Book a Ride</Link>
            <a href="#">Airport Rides</a>
            <a href="#">Schedule a Ride</a>
            <a href="#">Ride Options</a>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <a href="#">About Echo</a>
            <a href="#">Careers</a>
            <a href="#">Press</a>
            <a href="#">Blog</a>
          </div>
          <div className="footer-col">
            <h4>Support</h4>
            <a href="#">Help Center</a>
            <a href="#">Safety</a>
            <a href="#">Contact Us</a>
            <a href="#">Accessibility</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Echo Technologies Ltd. All rights reserved.</span>
        <div className="footer-legal">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Cookie Settings</a>
        </div>
      </div>
    </footer>
  )
}
