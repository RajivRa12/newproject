'use client'

import { useState, useEffect, useRef } from 'react'



const testimonials = [
  {
    quote: "I used to spend 4 hours a day scheduling clients manually and writing social captions. Now Wave and Aria do it for me. Highly recommended!",
    name: "Clara Chen",
    role: "Zen Yoga Studio Owner",
    img: "/assets/clara.png"
  },
  {
    quote: "Echo recovered 14 lapsed clients in my first week. That alone paid for ZenFlow for the next two years. The 0% commission is a game changer.",
    name: "Marcus Vance",
    role: "Mindfulness & Vibe Coach",
    img: "/assets/marcus.png"
  }
]

export default function Home() {
  const [emailAddress, setEmailAddress] = useState('')
  const [feedback, setFeedback] = useState({ text: '', isError: false })
  const [isSuccess, setIsSuccess] = useState(false)
  const [particles, setParticles] = useState([])
  const [activeTestimonial, setActiveTestimonial] = useState(0)
  const [isMobileActive, setIsMobileActive] = useState(false)
  
  const formRef = useRef(null)

  useEffect(() => {
    const handleMouseMove = (e) => {
      const cursorGlow = document.getElementById('cursorGlow')
      if (cursorGlow) {
        cursorGlow.style.opacity = '1'
        cursorGlow.style.left = `${e.clientX}px`
        cursorGlow.style.top = `${e.clientY}px`
      }
    }
    
    const handleMouseLeave = () => {
      const cursorGlow = document.getElementById('cursorGlow')
      if (cursorGlow) cursorGlow.style.opacity = '0'
    }

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseleave', handleMouseLeave)

    const revealItems = document.querySelectorAll('.reveal-item, .dashboard-mockup')
    const options = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal')
          observer.unobserve(entry.target)
        }
      })
    }, options)

    revealItems.forEach(item => observer.observe(item))

    const cards = document.querySelectorAll('.feature-card')
    const handleCardMove = (e, card) => {
      const rect = card.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      card.style.setProperty('--x', `${x}px`)
      card.style.setProperty('--y', `${y}px`)
    }

    cards.forEach(card => {
      const cardListener = (e) => handleCardMove(e, card)
      card.addEventListener('mousemove', cardListener)
      card._listener = cardListener
    })

    const header = document.getElementById('mainHeader')
    const handleScroll = () => {
      if (window.scrollY > 50) {
        header.classList.add('scrolled')
      } else {
        header.classList.remove('scrolled')
      }
    }
    window.addEventListener('scroll', handleScroll)

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
      observer.disconnect()
      window.removeEventListener('scroll', handleScroll)
      cards.forEach(card => {
        if (card._listener) card.removeEventListener('mousemove', card._listener)
      })
    }
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const handleWaitlistSubmit = (e) => {
    e.preventDefault()
    setFeedback({ text: '', isError: false })

    if (!emailAddress) {
      triggerError('Please enter your email address.')
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(emailAddress)) {
      triggerError('Please enter a valid email address.')
      return
    }

    const waitlist = JSON.parse(localStorage.getItem('zenflow_waitlist') || '[]')
    waitlist.push({ email: emailAddress, timestamp: new Date().toISOString() })
    localStorage.setItem('zenflow_waitlist', JSON.stringify(waitlist))

    spawnConfetti()
    setIsSuccess(true)
    setEmailAddress('')
    
    setTimeout(() => {
      setIsSuccess(false)
    }, 5000)
  }

  const triggerError = (msg) => {
    setFeedback({ text: msg, isError: true })
    if (formRef.current) {
      formRef.current.style.animation = 'none'
      formRef.current.offsetHeight
      formRef.current.style.animation = 'shake 0.4s ease'
    }
  }

  const spawnConfetti = () => {
    const count = 40
    const newParticles = []
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2
      const distance = 80 + Math.random() * 120
      const tx = Math.cos(angle) * distance
      const ty = Math.sin(angle) * distance
      const hue = 10 + Math.random() * 20
      
      newParticles.push({
        id: Math.random(),
        tx,
        ty,
        color: `hsl(${hue}, 95%, 60%)`,
        left: `calc(50% + ${(Math.random() - 0.5) * 50}px)`,
        top: `calc(50% + ${(Math.random() - 0.5) * 20}px)`
      })
    }
    setParticles(newParticles)
    setTimeout(() => setParticles([]), 800)
  }

  const handleTestimonialNav = (direction) => {
    if (direction === 'prev') {
      setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    } else {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length)
    }
  }

  return (
    <>
      <div className="bg-ambient">
        <div className="bg-glow-1"></div>
        <div className="bg-glow-2"></div>
      </div>
      <div className="bg-grid"></div>
      <div className="cursor-glow" id="cursorGlow"></div>

      <header id="mainHeader">
        <div className="container nav-container">
          <a href="#" className="logo" id="navLogo">
            ZenFlow
          </a>
          
          <nav>
            <ul className={`nav-links ${isMobileActive ? 'active' : ''}`} id="navLinks">
              <li><a href="#" id="navHome" onClick={() => setIsMobileActive(false)}>Home</a></li>
              <li><a href="#features" id="navFeatures" onClick={() => setIsMobileActive(false)}>AI Employees</a></li>
              <li><a href="#mockup" id="navMockup" onClick={() => setIsMobileActive(false)}>Explore Link</a></li>
              <li><a href="#testimonials" id="navTestimonials" onClick={() => setIsMobileActive(false)}>Reviews</a></li>
            </ul>
          </nav>
          
          <div className="nav-action-wrapper">
            <a href="#waitlist" className="nav-btn" id="navWaitlistCTA">Get Early Access</a>
          </div>

          <button 
            className={`mobile-toggle ${isMobileActive ? 'active' : ''}`} 
            id="mobileToggle" 
            aria-label="Toggle Menu"
            onClick={() => setIsMobileActive(!isMobileActive)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="container">
            <div className="reveal-item">
              <div className="badge" id="earlyAccessBadge">
                <span className="badge-dot"></span>
                Hire your first 3 AI employees. Free.
              </div>
            </div>
            
            <h1 className="reveal-item" style={{ transitionDelay: '0.1s' }}>
              <span className="gradient-text">Wellness marketplace &</span><br />
              <span className="gradient-text" style={{ opacity: 0.85 }}>AI tools for studios</span>
            </h1>
            
            <p className="reveal-item" style={{ transitionDelay: '0.2s' }}>
              Aria runs content. Wave automates bookings 24/7. Echo wins back lost clients.<br />
              One booking link, plans from $29/mo, 0% commission. Keep 100% of your earnings.
            </p>

            <div className="waitlist-form-container reveal-item" style={{ transitionDelay: '0.3s' }} id="waitlist">
              <form 
                className="waitlist-form" 
                id="waitlistForm" 
                ref={formRef}
                onSubmit={handleWaitlistSubmit}
                noValidate
              >
                <div className="email-input-group">
                  <div className="email-icon-wrapper">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'rgba(0, 0, 0, 0.4)' }}>
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </div>
                  
                  <input 
                    type="email" 
                    className="email-input" 
                    id="emailAddress" 
                    placeholder="Email Address" 
                    autoComplete="email"
                    value={emailAddress}
                    onChange={(e) => setEmailAddress(e.target.value)}
                  />
                </div>
                
                <button type="submit" className="submit-btn" id="submitBtn">
                  Hire Your AI Team
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </button>

                {particles.map((p) => (
                  <div 
                    key={p.id} 
                    className="confetti-particle"
                    style={{
                      left: p.left,
                      top: p.top,
                      backgroundColor: p.color,
                      '--tx': `${p.tx}px`,
                      '--ty': `${p.ty}px`
                    }}
                  />
                ))}

                <div className={`success-overlay ${isSuccess ? 'active' : ''}`} id="successOverlay">
                  <div className="success-icon">✓</div>
                  <span className="success-text" id="successText">Welcome to ZenFlow! Check your email shortly.</span>
                </div>
              </form>
              
              <div className={`form-feedback ${feedback.isError ? 'error' : ''}`} id="formFeedback">
                {feedback.text}
              </div>
            </div>

            <div className="hero-apps-coming reveal-item" style={{ transitionDelay: '0.4s' }}>
              <p className="apps-coming-title">Coming soon on</p>
              <div className="apps-coming-grid">
                
                <div className="app-store-card">
                  <div className="app-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"></path>
                    </svg>
                  </div>
                  <div className="app-text">
                    <span className="app-sub">Download on the</span>
                    <span className="app-main">App Store</span>
                  </div>
                  <span className="app-soon-badge">Soon</span>
                </div>

                <div className="app-store-card">
                  <div className="app-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M3.18 23.76c.37.2.8.22 1.2.04l12.44-7.09-2.9-2.9-10.74 9.95zm17.87-10.93-2.71-1.55-3.06 3.06 3.06 3.06 2.74-1.56c.78-.44.78-1.56-.03-2.01zM2 1.47C1.82 1.73 1.72 2.06 1.72 2.44v19.12c0 .38.11.71.29.97L13.1 12 2 1.47zm9.86 9.78 2.3-2.3-10.4-5.9c-.36-.2-.75-.22-1.08-.08l9.18 8.28z"></path>
                    </svg>
                  </div>
                  <div className="app-text">
                    <span className="app-sub">Get it on</span>
                    <span className="app-main">Google Play</span>
                  </div>
                  <span className="app-soon-badge">Soon</span>
                </div>

              </div>
            </div>
          </div>
        </section>

        <section className="mockup-section" id="mockup">
          <div className="container">
            <div className="dashboard-mockup" id="appMockup">
              
              <div className="mockup-sidebar">
                <div className="sidebar-logo">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" stroke-width="2.5">
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                  </svg>
                  ZenFlow
                </div>
                
                <div className="sidebar-nav">
                  <div className="sidebar-nav-item active" id="sidebarMatchBtn">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                      <circle cx="9" cy="7" r="4"></circle>
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                      <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                    </svg>
                    AI Employees
                  </div>
                </div>
              </div>

              <div className="mockup-content">
                <div className="mockup-header">
                  <h3 id="mockupPanelTitle">Manage AI Employees</h3>
                </div>

                <div className="mock-cards-grid" id="mockMatchesGrid">
                  <div className="mock-card">
                    <div className="mock-card-header">
                      <img src="/assets/liam.png" alt="Aria" className="mock-avatar" />
                      <div className="mock-user-info">
                        <div className="mock-username">Aria</div>
                        <div className="mock-user-status">
                          <span className="status-indicator"></span>
                          Content AI Manager
                        </div>
                      </div>
                      <div className="mock-match-score">Active</div>
                    </div>
                    <div className="mock-card-body">
                      &quot;Drafted 3 Instagram carousels, 2 email newsletters, and a video reel script matching your exact voice and vibe today.&quot;
                    </div>
                    <div className="mock-tags">
                      <span className="mock-tag">Instagram Carousels</span>
                      <span className="mock-tag">Reel Scripts</span>
                      <span className="mock-tag">Emails</span>
                    </div>
                    <div className="mock-card-footer">
                      <span className="mock-location">📍 Content Engine</span>
                      <button className="mock-cta-btn">Configure</button>
                    </div>
                  </div>

                  <div className="mock-card">
                    <div className="mock-card-header">
                      <img src="/assets/sofia.png" alt="Wave" className="mock-avatar" />
                      <div className="mock-user-info">
                        <div className="mock-username">Wave</div>
                        <div className="mock-user-status">
                          <span className="status-indicator"></span>
                          Autopilot Booking Agent
                        </div>
                      </div>
                      <div className="mock-match-score">24/7 Online</div>
                    </div>
                    <div className="mock-card-body">
                      &quot;Handled 18 studio booking queries instantly today, scheduled 5 private sessions, and processed Stripe payments automatically.&quot;
                    </div>
                    <div className="mock-tags">
                      <span className="mock-tag">Online 24/7</span>
                      <span className="mock-tag">Stripe Sync</span>
                      <span className="mock-tag">0% Commission</span>
                    </div>
                    <div className="mock-card-footer">
                      <span className="mock-location">📍 Booking Gateway</span>
                      <button className="mock-cta-btn">Configure</button>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>

        <section className="features-section" id="features">
          <div className="container">
            <div className="section-header reveal-item">
              <h2>A Dedicated Team of AI Employees</h2>
              <p>Stop wasting time on admin, copywriting, and re-engaging drifting clients. Let AI take the load.</p>
            </div>

            <div className="features-grid">
              <div className="feature-card reveal-item" style={{ transitionDelay: '0.1s' }}>
                <div className="feature-icon-wrapper">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                  </svg>
                </div>
                <h3>Aria (Content Manager)</h3>
                <p>Social growth on autopilot. Aria writes Instagram caption carousels, email announcements, and high-impact video reel scripts matched to your precise voice.</p>
              </div>

              <div className="feature-card reveal-item" style={{ transitionDelay: '0.2s' }}>
                <div className="feature-icon-wrapper">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                </div>
                <h3>Wave (Booking Autopilot)</h3>
                <p>Wave answers questions, books sessions, and collects Stripe payments instantly 24/7. Keep 100% of your booking money.</p>
              </div>

              <div className="feature-card reveal-item" style={{ transitionDelay: '0.3s' }}>
                <div className="feature-icon-wrapper">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                    <polyline points="2 17 12 22 22 17"></polyline>
                    <polyline points="2 12 12 17 22 12"></polyline>
                  </svg>
                </div>
                <h3>Echo (Client Retention)</h3>
                <p>Maximize your bookings. Echo tracks client history, sends automated birthday rewards, and re-engages drifting students before they lapse.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="testimonials-section" id="testimonials">
          <div className="container testimonials-grid">
            <div className="stats-column reveal-item">
              <div className="stat-item">
                <span className="stat-number" id="statMembers">1,200+</span>
                <span className="stat-label">Wellness Studios & Practitioners</span>
              </div>
              <div className="stat-item">
                <span className="stat-number" id="statCities">0%</span>
                <span className="stat-label">Commissions Taken on Bookings</span>
              </div>
              <div className="stat-item">
                <span className="stat-number" id="statConnections">24/7</span>
                <span className="stat-label">Autopilot Booking System</span>
              </div>
            </div>

            <div className="testimonials-column reveal-item" style={{ transitionDelay: '0.2s' }}>
              {testimonials.map((t, idx) => (
                <div 
                  key={t.name}
                  className={`testimonial-card ${activeTestimonial === idx ? 'active' : ''}`} 
                  data-index={idx}
                  style={{ display: activeTestimonial === idx ? 'flex' : 'none' }}
                >
                  <div className="testimonial-quote">
                    &quot;{t.quote}&quot;
                  </div>
                  <div className="testimonial-author">
                    <img src={t.img} alt={t.name} className="author-img" />
                    <div>
                      <div className="author-name">{t.name}</div>
                      <div className="author-role">{t.role}</div>
                    </div>
                  </div>
                </div>
              ))}

              <div className="testimonial-nav">
                <button 
                  className="testimonial-nav-btn" 
                  id="prevTestimonial" 
                  aria-label="Previous Review"
                  onClick={() => handleTestimonialNav('prev')}
                >
                  ←
                </button>
                <button 
                  className="testimonial-nav-btn" 
                  id="nextTestimonial" 
                  aria-label="Next Review"
                  onClick={() => handleTestimonialNav('next')}
                >
                  →
                </button>
              </div>

            </div>
          </div>
        </section>

        <section className="cta-section">
          <div className="container">
            <div className="cta-box reveal-item">
              <h2>Hire your first 3 AI Employees</h2>
              <p>Launch bookings, social content strategies, and smart retention loops in about 60 seconds.</p>
              <a href="#waitlist" className="submit-btn" style={{ display: 'inline-flex', width: 'auto' }} id="bottomCTA">
                Hire Your Team Now
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          <div className="footer-grid">
            <div className="footer-logo-desc">
              <a href="#" className="logo" style={{ marginBottom: '0.5rem' }} id="footerLogo">
                ZenFlow
              </a>
              <p>Discover wellness studios, therapists and coaches — plus AI tools that automate bookings, content, and retention loops.</p>
            </div>

            <div className="footer-socials">
              <a href="#" className="social-link" aria-label="Twitter">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
                </svg>
              </a>
              <a href="#" className="social-link" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a href="#" className="social-link" aria-label="LinkedIn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>
            </div>
          </div>

          <div className="footer-bottom">
            <span className="footer-copy">&copy; 2026 ZenFlow. All rights reserved. Designed for wellness growth.</span>
            <ul className="footer-links">
              <li><a href="#" id="footerPrivacy">Privacy Policy</a></li>
              <li><a href="#" id="footerTerms">Terms of Service</a></li>
              <li><a href="#" id="footerContact">Contact</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </>
  )
}
