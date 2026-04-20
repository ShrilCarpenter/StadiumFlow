import React, { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Radio, Map, Eye, Armchair, Crown, TrendingDown,
  ArrowRight, Shield, Sparkles, Cloud, Database, Cpu, ChevronDown
} from 'lucide-react'

/* ── Intersection Observer hook for scroll animations ── */
function useOnScreen(ref, threshold = 0.15) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold })
    obs.observe(el)
    return () => obs.disconnect()
  }, [ref, threshold])
  return visible
}

function FadeIn({ children, className = '', delay = 0, style = {} }) {
  const ref = useRef()
  const vis = useOnScreen(ref)
  return (
    <div
      ref={ref}
      className={`fade-in ${vis ? 'visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms`, ...style }}
    >
      {children}
    </div>
  )
}

/* ── Data ── */
const chartData = [
  { label: 'Mon', value: 65, color: '#00c2ff' },
  { label: 'Tue', value: 80, color: '#00c2ff' },
  { label: 'Wed', value: 45, color: '#00c2ff' },
  { label: 'Thu', value: 92, color: '#00c2ff' },
  { label: 'Fri', value: 70, color: '#00c2ff' },
  { label: 'Sat', value: 100, color: '#8b5cf6' },
  { label: 'Sun', value: 85, color: '#8b5cf6' },
]

const features = [
  { icon: Radio, title: 'Live Pulse', desc: 'Crowdsourced real-time tracking with millimeter-level floor sensor coordination.', color: 'blue' },
  { icon: Eye, title: 'Mirage', desc: 'Adaptive predictive modeling that forecasts crowd movement minutes before they happen.', color: 'purple' },
  { icon: Armchair, title: 'Seat Service', desc: 'Ordering, queue management, and mobile seat-delivery reducing wait times by up to 43%.', color: 'green' },
  { icon: Crown, title: 'Elite Lounge', desc: 'Deep analytics for VIP areas and hospitality tiers delivering premium guest services.', color: 'orange' },
]

const densityLevels = [
  { color: '#10b981', label: 'Low' },
  { color: '#f59e0b', label: 'Moderate' },
  { color: '#ef4444', label: 'High' },
]

/* ── Particles Component ── */
function HeroParticles() {
  return (
    <div className="hero-particles">
      {Array.from({ length: 30 }).map((_, i) => (
        <div
          key={i}
          className="particle"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 8}s`,
            animationDuration: `${6 + Math.random() * 6}s`,
          }}
        />
      ))}
    </div>
  )
}

/* ── Animated Counter ── */
function Counter({ target, suffix = '' }) {
  const [val, setVal] = useState(0)
  const ref = useRef()
  const vis = useOnScreen(ref)

  useEffect(() => {
    if (!vis) return
    let start = 0
    const step = target / 60
    const timer = setInterval(() => {
      start += step
      if (start >= target) { setVal(target); clearInterval(timer) }
      else setVal(Math.floor(start))
    }, 16)
    return () => clearInterval(timer)
  }, [vis, target])

  return <span ref={ref}>{val.toLocaleString()}{suffix}</span>
}

/* ═══════════════════════════════════════════
   DASHBOARD COMPONENT
   ═══════════════════════════════════════════ */
export default function Dashboard() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('Heatmap')

  return (
    <>
      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-bg">
          <img src="/stadium_render.png" alt="Stadium aerial view" />
        </div>
        <HeroParticles />
        <div className="hero-content">
          <h1>
            Redefining the<br />
            <span className="gradient-text">Arena Experience</span>
          </h1>
          <p className="hero-subtitle">
            Real-time crowd intelligence and predictive spatial mapping for smarter, safer, and more enjoyable stadiums — powered by AI.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary" onClick={() => navigate('/map')}>
              <Map size={16} /> View Live Map
            </button>
            <button className="btn-secondary">
              <Sparkles size={16} /> Request Demo
            </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
          zIndex: 2, animation: 'pulse 2s ease-in-out infinite'
        }}>
          <span style={{ fontSize: 10, letterSpacing: 2, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
            Scroll to explore
          </span>
          <ChevronDown size={18} style={{ color: 'var(--accent)', opacity: 0.6 }} />
        </div>
      </section>


      {/* ── LIVE MAP PREVIEW ── */}
      <section className="livemap-section">
        <div className="section-container">
          <FadeIn>
            <div className="livemap-header">
              <div>
                <div className="section-badge">
                  <span className="dot-live"></span> LIVE TRANSMISSION
                </div>
                <h2 className="section-title-lg">Kinetic Observatory</h2>
              </div>
              <div className="livemap-tabs">
                {['Heatmap', 'Flow Path', 'Density'].map(tab => (
                  <button
                    key={tab}
                    className={`livemap-tab ${activeTab === tab ? 'active' : ''}`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={100}>
            <div className="livemap-card">
              <div className="livemap-visual">
                <img src="/stadium_render.png" alt="Live stadium view" />
              </div>

              {/* Floating Badges */}
              <div className="map-badge map-badge-spectators">
                <div className="badge-label">Connected Nodes</div>
                <div className="badge-value"><Counter target={88402} /></div>
              </div>

              <div className="map-badge map-badge-density">
                <div className="badge-label">Crowd Density</div>
                <div className="density-dots">
                  {densityLevels.map((d, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <div className="density-dot" style={{ background: d.color }}></div>
                      <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>{d.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="map-badge map-badge-temp">
                <div className="badge-label">Field Status</div>
                <div className="badge-value" style={{ fontSize: 14, color: 'var(--green)' }}>● Active</div>
                <div className="badge-sub">Temp: 22.4°C</div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>


      {/* ── FEATURES ── */}
      <section className="features-section">
        <div className="section-container">
          <FadeIn>
            <div className="section-header">
              <h2 className="section-title-lg">Core Ecosystem</h2>
              <p className="section-subtitle">
                Modular intelligence designed to integrate seamlessly with your existing stadium
                infrastructure.
              </p>
            </div>
          </FadeIn>

          <div className="features-grid">
            {features.map((f, i) => (
              <FadeIn key={i} delay={i * 80}>
                <div className="feature-card">
                  <div className={`feature-icon ${f.color}`}>
                    <f.icon size={22} />
                  </div>
                  <div className="feature-title">{f.title}</div>
                  <div className="feature-desc">{f.desc}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>


      {/* ── INSIGHTS ── */}
      <section className="insights-section">
        <div className="section-container">
          <div className="insights-grid">
            <FadeIn>
              <div className="insights-text">
                <h2>Data-Driven<br />Operational Clarity</h2>
                <p>
                  Say goodbye to guesswork. Our dashboard translates complex
                  kinetic data into actionable insights, helping you make informed
                  decisions on the floor of the game.
                </p>
                <div className="insight-bullet">
                  <div className="bullet-icon red">
                    <Shield size={14} />
                  </div>
                  <div className="bullet-text">
                    <strong>Real-time Bottleneck Alerts</strong><br />
                    Instant notification when core death-count corridors hit thresholds.
                  </div>
                </div>
                <div className="insight-bullet">
                  <div className="bullet-icon green">
                    <TrendingDown size={14} />
                  </div>
                  <div className="bullet-text">
                    <strong>Egress Efficiency Scoring</strong><br />
                    Continuous exit strategies or max crowd-egressing in 17 minutes faster.
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={150}>
              <div className="chart-card">
                <div className="chart-header">
                  <div>
                    <div className="chart-title">Wait Time Trends</div>
                    <div className="chart-period">WEEKLY OVERVIEW · GATE A-12</div>
                  </div>
                  <div className="chart-change positive">
                    <TrendingDown size={12} /> -12%
                  </div>
                </div>

                <div className="chart-bars">
                  {chartData.map((bar, i) => (
                    <div
                      key={i}
                      className="chart-bar"
                      style={{
                        height: `${bar.value}%`,
                        background: bar.color,
                        opacity: 0.8,
                        boxShadow: `0 0 12px rgba(0, 194, 255, 0.2)`,
                      }}
                    >
                      <div className="bar-tooltip">{bar.value} min</div>
                    </div>
                  ))}
                </div>
                <div className="chart-labels-row">
                  {chartData.map((bar, i) => (
                    <span key={i}>{bar.label}</span>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>


      {/* ── TECH STRIP ── */}
      <section className="tech-section">
        <div className="section-container">
          <FadeIn>
            <div className="tech-label">Built with Industry Standards</div>
            <div className="tech-logos">
              <div className="tech-item">
                <Cloud size={22} /> Google Cloud
              </div>
              <div className="tech-item">
                <Database size={22} /> Firebase
              </div>
              <div className="tech-item">
                <Cpu size={22} /> Edge Compute
              </div>
            </div>
          </FadeIn>
        </div>
      </section>


      {/* ── CTA ── */}
      <section className="cta-section">
        <div className="section-container">
          <FadeIn>
            <div className="cta-card">
              <h2>Ready to evolve your venue?</h2>
              <p>
                Join the world's most innovative stadiums and start optimizing
                your kinetic flow today.
              </p>
              <button className="btn-cta">
                Schedule a Consultation <ArrowRight size={16} />
              </button>
            </div>
          </FadeIn>
        </div>
      </section>


      {/* ── FOOTER ── */}
      <footer className="sf-footer">
        <div className="footer-inner">
          <div className="footer-brand">Stadium Flow</div>
          <div className="footer-links">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">API Status</a>
          </div>
          <div className="footer-copy">
            © 2026 Stadium Flow Kinetic Arena. All rights reserved.
          </div>
        </div>
      </footer>
    </>
  )
}
