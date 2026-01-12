import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="App">
      {/* Mobile-First Navigation */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <div className="nav-logo">
            <span className="logo-icon">🏸</span>
            <span className="logo-text">ShuttleTurf</span>
          </div>
          <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            <li><a href="#home" onClick={closeMenu}>🏠 Home</a></li>
            <li><a href="#about" onClick={closeMenu}>ℹ️ About</a></li>
            <li><a href="#facilities" onClick={closeMenu}>🏢 Facilities</a></li>
            <li><a href="#pricing" onClick={closeMenu}>💰 Pricing</a></li>
            <li><a href="#contact" onClick={closeMenu}>📞 Contact</a></li>
            <li className="mobile-cta">
              <a href="tel:+919876543210" className="mobile-call-btn" onClick={closeMenu}>
                📞 Call Now
              </a>
            </li>
            <li className="mobile-cta">
              <a href="https://wa.me/919876543210" className="mobile-whatsapp-btn" onClick={closeMenu} target="_blank" rel="noopener noreferrer">
                💬 WhatsApp
              </a>
            </li>
          </ul>
          <div className={`hamburger ${isMenuOpen ? 'active' : ''}`} onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-bg"></div>
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Play Badminton at a 
              <span className="highlight"> Premium Indoor</span> 
              <br />Shuttle Turf
            </h1>
            <p className="hero-subtitle">Experience world-class badminton with professional courts, premium equipment, and unmatched facilities</p>
            <div className="hero-buttons">
              <a href="tel:+919876543210" className="btn btn-primary mobile-priority">
                <span>📞 Call to Book</span>
              </a>
              <a href="https://wa.me/919876543210" className="btn btn-secondary mobile-priority" target="_blank" rel="noopener noreferrer">
                <span>💬 WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
        <div className="scroll-indicator">
          <div className="scroll-arrow"></div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">About Us</span>
            <h2>Why Choose Our Turf?</h2>
            <p>We provide the ultimate badminton experience with state-of-the-art facilities</p>
          </div>
          <div className="about-grid">
            <div className="about-card">
              <div className="card-icon">🏆</div>
              <h3>Professional Standards</h3>
              <p>Tournament-grade courts with proper dimensions and lighting</p>
            </div>
            <div className="about-card">
              <div className="card-icon">⚡</div>
              <h3>Modern Equipment</h3>
              <p>Latest badminton gear and well-maintained facilities</p>
            </div>
            <div className="about-card">
              <div className="card-icon">👥</div>
              <h3>All Skill Levels</h3>
              <p>Perfect for beginners, intermediates, and advanced players</p>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section id="facilities" className="facilities">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Facilities</span>
            <h2>World-Class Amenities</h2>
          </div>
          <div className="facilities-grid">
            <div className="facility-card">
              <div className="facility-icon">🏸</div>
              <h3>Indoor Courts</h3>
              <p>Climate-controlled professional courts</p>
            </div>
            <div className="facility-card">
              <div className="facility-icon">🚿</div>
              <h3>Changing Rooms</h3>
              <p>Clean, spacious locker facilities</p>
            </div>
            <div className="facility-card">
              <div className="facility-icon">💧</div>
              <h3>Refreshments</h3>
              <p>Fresh water and snack counter</p>
            </div>
            <div className="facility-card">
              <div className="facility-icon">🪑</div>
              <h3>Spectator Area</h3>
              <p>Comfortable seating for friends & family</p>
            </div>
            <div className="facility-card">
              <div className="facility-icon">🚗</div>
              <h3>Free Parking</h3>
              <p>Ample parking space available</p>
            </div>
            <div className="facility-card">
              <div className="facility-icon">🛡️</div>
              <h3>Safety First</h3>
              <p>Well-maintained and secure premises</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="pricing">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Pricing</span>
            <h2>Affordable Rates</h2>
            <p>Competitive pricing for premium facilities</p>
          </div>
          <div className="pricing-grid">
            <div className="pricing-card">
              <div className="pricing-header">
                <h3>Peak Hours</h3>
                <div className="price">₹200<span>/hour</span></div>
              </div>
              <div className="pricing-time">6:00 AM - 10:00 AM<br/>5:00 PM - 10:00 PM</div>
              <ul className="pricing-features">
                <li>✓ Premium court access</li>
                <li>✓ Equipment included</li>
                <li>✓ All facilities</li>
              </ul>
            </div>
            <div className="pricing-card featured">
              <div className="popular-badge">Most Popular</div>
              <div className="pricing-header">
                <h3>Off-Peak Hours</h3>
                <div className="price">₹150<span>/hour</span></div>
              </div>
              <div className="pricing-time">10:00 AM - 5:00 PM</div>
              <ul className="pricing-features">
                <li>✓ Premium court access</li>
                <li>✓ Equipment included</li>
                <li>✓ All facilities</li>
                <li>✓ Best value</li>
              </ul>
            </div>
            <div className="pricing-card">
              <div className="pricing-header">
                <h3>Group Booking</h3>
                <div className="price">10%<span> off</span></div>
              </div>
              <div className="pricing-time">4+ players</div>
              <ul className="pricing-features">
                <li>✓ Group discount</li>
                <li>✓ Extended play time</li>
                <li>✓ Tournament setup</li>
              </ul>
            </div>
          </div>
        </div>
      </section>



      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Contact</span>
            <h2>Get in Touch</h2>
            <p>Ready to play? Book your court or ask us anything</p>
          </div>
          <div className="mobile-contact-actions">
            <a href="tel:+919876543210" className="mobile-action-btn call-btn">
              <div className="action-icon">📞</div>
              <div className="action-text">
                <h4>Call Now</h4>
                <span>+91 98765 43210</span>
              </div>
            </a>
            <a href="https://wa.me/919876543210" className="mobile-action-btn whatsapp-btn" target="_blank" rel="noopener noreferrer">
              <div className="action-icon">💬</div>
              <div className="action-text">
                <h4>WhatsApp</h4>
                <span>Quick Booking</span>
              </div>
            </a>
          </div>
          
          <div className="contact-info-mobile">
            <div className="info-item">
              <span className="info-icon">🕒</span>
              <span>6:00 AM - 10:00 PM Daily</span>
            </div>
            <div className="info-item">
              <span className="info-icon">📧</span>
              <a href="mailto:info@shuttleturf.com">info@shuttleturf.com</a>
            </div>
          </div>
          
          <div className="map-container mobile-map">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.826!2d79.65862495020146!3d11.101693796730157!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTHCsDA2JzA2LjEiTiA3OcKwMzknMzEuMCJF!5e0!3m2!1sen!2sin!4v1735123456789!5m2!1sen!2sin"
              width="100%" 
              height="250" 
              style={{border:0}} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Shuttle Turf Location">
            </iframe>
            <a 
              href="https://www.google.com/maps/dir/?api=1&destination=11.101693796730157,79.65862495020146" 
              className="directions-btn" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              🧭 Get Directions
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo">
              <span className="logo-icon">🏸</span>
              <span className="logo-text">ShuttleTurf</span>
            </div>
            <p>&copy; 2024 ShuttleTurf. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;