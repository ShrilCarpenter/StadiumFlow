import React, { useState } from 'react'
import { MapPin, ArrowRight, Clock, Route, Compass, Accessibility, Zap, Users } from 'lucide-react'
import { navigationRoutes } from '../data'

const routeModes = [
  { id: 'fast', label: 'Fastest', icon: Zap, desc: 'High Energy', color: 'var(--electric-bright)' },
  { id: 'quiet', label: 'Least Crowded', icon: Users, desc: 'Social Distanced', color: 'var(--success)' },
  { id: 'access', label: 'Accessible', icon: Accessibility, desc: 'Step-Free Route', color: 'var(--purple)' },
]

export default function Navigation() {
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [expanded, setExpanded] = useState(null)
  const [mode, setMode] = useState('fast')

  const filtered = navigationRoutes.filter(r => {
    return (!from || r.from.toLowerCase().includes(from.toLowerCase())) &&
           (!to || r.to.toLowerCase().includes(to.toLowerCase()))
  })

  return (
    <div className="animate-in">
      <div className="page-header">
        <div className="page-header-left">
          <h1 className="page-title">Smart <span className="electric">Guide</span></h1>
          <p className="page-subtitle">
            <Compass size={14} /> 3D pathfinding · Seat, Gate, or Food
          </p>
        </div>
        <div className="page-header-right">
          <span className="pill pill-electric">● {filtered.length} Routes</span>
        </div>
      </div>

      {/* Search Bar */}
      <div className="glass glass-pad mb-20" style={{ padding: '18px 22px' }}>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px', background: 'var(--obsidian-elevated)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)' }}>
            <div style={{ width: 24, height: 24, borderRadius: '50%', background: 'var(--success-dim)', border: '1px solid rgba(52,211,153,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--success)' }} />
            </div>
            <input placeholder='From: "YOU" — Current Location' value={from} onChange={e => setFrom(e.target.value)}
              style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', color: 'var(--text-primary)', fontFamily: 'var(--font-body)', fontSize: 13 }} id="nav-from" />
          </div>
          <ArrowRight size={18} style={{ color: 'var(--electric-bright)', flexShrink: 0 }} />
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px', background: 'var(--obsidian-elevated)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)' }}>
            <div style={{ width: 24, height: 24, borderRadius: '50%', background: 'var(--sunset-dim)', border: '1px solid var(--sunset-border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <MapPin size={12} style={{ color: 'var(--sunset)' }} />
            </div>
            <input placeholder='To: "SEAT" — Section A, Row 12' value={to} onChange={e => setTo(e.target.value)}
              style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', color: 'var(--text-primary)', fontFamily: 'var(--font-body)', fontSize: 13 }} id="nav-to" />
          </div>
          <button className="btn btn-electric"><Compass size={14} /> Navigate</button>
        </div>

        {/* Route Mode Toggle */}
        <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
          {routeModes.map(rm => (
            <div key={rm.id} onClick={() => setMode(rm.id)}
              className="glass glass-3d"
              style={{
                flex: 1, padding: '12px 14px', cursor: 'pointer',
                textAlign: 'center',
                border: `1px solid ${mode === rm.id ? rm.color : 'var(--border)'}`,
                background: mode === rm.id ? `${rm.color}10` : 'transparent',
                borderRadius: 'var(--radius-sm)',
                transition: 'var(--transition)',
              }}>
              <rm.icon size={18} style={{ color: mode === rm.id ? rm.color : 'var(--text-muted)', marginBottom: 4, transition: 'color 0.3s' }} />
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 11, fontWeight: 600, color: mode === rm.id ? rm.color : 'var(--text-secondary)', letterSpacing: '0.5px', transition: 'color 0.3s' }}>{rm.label}</div>
              <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>{rm.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid-3-2">
        {/* Route Results */}
        <div>
          <div className="section-label electric">Computed Routes</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }} className="stagger">
            {filtered.map(route => (
              <div className="glass glass-3d glass-pad" key={route.id}
                onClick={() => setExpanded(expanded === route.id ? null : route.id)}
                style={{ cursor: 'pointer', padding: '18px 20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--success)', boxShadow: '0 0 6px rgba(52,211,153,0.4)' }} />
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 600 }}>{route.from}</span>
                  <ArrowRight size={14} style={{ color: 'var(--electric-bright)' }} />
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--sunset)', boxShadow: '0 0 6px rgba(255,182,147,0.4)' }} />
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 600 }}>{route.to}</span>
                </div>

                <div style={{ display: 'flex', gap: 24 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Route size={12} style={{ color: 'var(--text-muted)' }} />
                    <span className="stat-label" style={{ marginBottom: 0 }}>Distance</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 700, color: 'var(--electric-bright)' }}>{route.distance}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Clock size={12} style={{ color: 'var(--text-muted)' }} />
                    <span className="stat-label" style={{ marginBottom: 0 }}>ETA</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 700, color: 'var(--sunset)' }}>{route.time}</span>
                  </div>
                </div>

                {expanded === route.id && (
                  <div style={{ marginTop: 16, paddingTop: 14, borderTop: '1px solid var(--border)' }}>
                    <div className="stat-label" style={{ marginBottom: 12 }}>3D Path Visualization</div>
                    {/* Path visualization */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 0, position: 'relative', padding: '8px 0' }}>
                      {route.path.map((step, idx) => (
                        <React.Fragment key={idx}>
                          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 1 }}>
                            <div style={{
                              width: 28, height: 28, borderRadius: '50%',
                              background: idx === 0 ? 'var(--success-dim)' : idx === route.path.length - 1 ? 'var(--sunset-dim)' : 'var(--electric-dim)',
                              border: `2px solid ${idx === 0 ? 'var(--success)' : idx === route.path.length - 1 ? 'var(--sunset)' : 'var(--electric-bright)'}`,
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                              fontSize: 10, fontWeight: 700, color: idx === 0 ? 'var(--success)' : idx === route.path.length - 1 ? 'var(--sunset)' : 'var(--electric-bright)',
                              boxShadow: `0 0 10px ${idx === 0 ? 'rgba(52,211,153,0.2)' : idx === route.path.length - 1 ? 'rgba(255,182,147,0.2)' : 'rgba(0,98,255,0.2)'}`,
                            }}>
                              {idx + 1}
                            </div>
                            <span style={{ fontSize: 10, color: 'var(--text-secondary)', marginTop: 6, whiteSpace: 'nowrap' }}>{step}</span>
                          </div>
                          {idx < route.path.length - 1 && (
                            <div style={{ flex: 1, height: 2, background: 'linear-gradient(90deg, var(--electric-dim), var(--electric-border), var(--electric-dim))', margin: '0 4px', marginBottom: 18 }} />
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div>
          <div className="section-label">Quick Access</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }} className="stagger">
            {[
              { name: 'First Aid Station', loc: 'Near Gate A', icon: '🏥', status: 'Available', color: 'success' },
              { name: 'Information Desk', loc: 'Main Lobby', icon: 'ℹ️', status: 'Available', color: 'success' },
              { name: 'Lost & Found', loc: 'Admin Room 102', icon: '📦', status: 'Open', color: 'success' },
              { name: 'ATM', loc: 'East Wing', icon: '🏧', status: 'In Service', color: 'electric' },
            ].map((item, i) => (
              <div className="glass glass-3d glass-pad" key={i} style={{ padding: '14px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontSize: 22 }}>{item.icon}</span>
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 600 }}>{item.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{item.loc}</div>
                  </div>
                </div>
                <span className={`pill pill-${item.color}`} style={{ fontSize: 9 }}>{item.status}</span>
              </div>
            ))}
          </div>

          <div className="section-label" style={{ marginTop: 24 }}>Navigation Tips</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }} className="stagger">
            {[
              '🚪 Gate B → fastest entry to East Wing',
              '🛗 Section E elevators for VIP access',
              '🍔 Food Court via West & South corridors',
              '🟢 Green floor markings → emergency exits',
            ].map((tip, i) => (
              <div key={i} className="glass" style={{
                padding: '10px 14px', fontSize: 12,
                color: 'var(--text-secondary)',
              }}>{tip}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
