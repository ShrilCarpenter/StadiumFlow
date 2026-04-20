import React from 'react'
import { Share2, Download, Maximize2, MapPin, Wifi } from 'lucide-react'
import { ticketInfo } from '../data'

const qrData = [
  1,1,1,1,0,1,0,1,1,0,1,1,0,0,1,1,
  1,0,0,0,1,1,0,1,0,1,0,1,1,0,1,0,
  1,0,1,0,1,0,1,1,1,0,1,0,0,1,0,1,
  1,0,0,0,1,0,0,0,0,1,1,1,0,1,1,0,
  1,1,1,1,0,1,0,1,0,0,1,0,1,0,1,1,
  0,0,0,0,1,0,1,0,1,1,0,1,0,1,0,0,
  1,0,1,0,1,1,1,0,0,1,1,0,1,1,0,1,
  1,1,1,1,0,0,1,1,1,0,0,1,0,1,1,1,
  1,0,0,0,1,1,0,0,0,1,0,1,1,0,0,1,
  1,0,1,0,0,1,0,1,1,0,1,0,1,0,1,0,
  1,0,0,0,1,0,1,1,0,1,1,0,0,1,1,0,
  1,1,1,1,0,1,0,0,1,0,0,1,1,0,1,1,
]

export default function Ticket() {
  return (
    <div className="animate-in">
      <div className="page-header">
        <div className="page-header-left">
          <h1 className="page-title">Elite <span className="electric">Lounge</span></h1>
          <p className="page-subtitle">
            <Wifi size={14} /> VIP Platinum · Encrypted digital pass
          </p>
        </div>
        <div className="page-header-right">
          <button className="btn btn-secondary"><Share2 size={14} /> Transfer Pass</button>
          <button className="btn btn-primary"><Download size={14} /> Save Offline</button>
        </div>
      </div>

      <div className="grid-3-2">
        {/* Main Ticket */}
        <div className="ticket-hologram">
          <div className="ticket-header-bar">
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div className="ticket-badge-icon">
                <span style={{ fontSize: 18 }}>⚡</span>
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700, letterSpacing: '0.5px' }}>VIP Platinum Access</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)' }}>ID: {ticketInfo.ticketId}</div>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700, color: 'var(--sunset)' }}>{ticketInfo.eventName}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{ticketInfo.date} · {ticketInfo.time}</div>
            </div>
          </div>

          {/* QR Code */}
          <div className="ticket-qr-zone">
            <div className="ticket-qr-bracket">
              <div style={{
                width: 170, height: 170, background: '#fafafa',
                display: 'grid', gridTemplateColumns: 'repeat(16, 1fr)',
                gap: 0, padding: 10, borderRadius: 'var(--radius-sm)',
                boxShadow: '0 0 40px rgba(0,98,255,0.08)',
              }}>
                {qrData.map((cell, i) => (
                  <div key={i} style={{ background: cell ? '#0a0c10' : '#fafafa', aspectRatio: '1' }} />
                ))}
              </div>
            </div>
          </div>

          {/* Seat Grid */}
          <div className="ticket-seat-grid">
            {[
              { label: 'Section', value: ticketInfo.section.charAt(0) },
              { label: 'Row', value: ticketInfo.row.replace('R', '') },
              { label: 'Seat', value: ticketInfo.seat },
              { label: 'Gate', value: ticketInfo.gate.replace('Gate ', '') },
            ].map((s, i) => (
              <div className="ticket-seat-cell" key={i}>
                <div className="ticket-seat-label">{s.label}</div>
                <div className="ticket-seat-value">{s.value}</div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="ticket-footer">
            Encrypted Ticket Asset · Verified Blockchain Seat
          </div>

          {/* Meta */}
          <div className="ticket-meta-bar">
            <div>
              <span className="stat-label">Ticket Policy</span>
              <div style={{ fontSize: 12, marginTop: 2 }}>Non-Transferable after Entry</div>
            </div>
            <div>
              <span className="stat-label">Organizer</span>
              <div style={{ fontSize: 12, marginTop: 2 }}>Orbital Galactic Sports</div>
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-muted)', alignSelf: 'center' }}>
              TXN: 0x44F...B22A | BLOCK: 19,204,551
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="ticket-sidebar stagger">
          {/* 3D Seat POV */}
          <div className="glass glass-pad" style={{ position: 'relative' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
              <div>
                <div className="stat-label" style={{ marginBottom: 4 }}>Seat Context · 3D POV</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Level 1 · South-West Bowl</div>
              </div>
              <Maximize2 size={14} style={{ color: 'var(--text-muted)', cursor: 'pointer' }} />
            </div>
            <div style={{ perspective: '600px' }}>
              <svg viewBox="0 0 200 120" style={{ width: '100%', transform: 'rotateX(10deg)', transformOrigin: 'center 80%' }}>
                <defs>
                  <radialGradient id="seatGlow" cx="50%" cy="70%" r="40%">
                    <stop offset="0%" stopColor="rgba(248,113,113,0.08)" />
                    <stop offset="100%" stopColor="transparent" />
                  </radialGradient>
                </defs>
                <ellipse cx="100" cy="62" rx="88" ry="52" fill="none" stroke="rgba(248,113,113,0.15)" strokeWidth="8" />
                <ellipse cx="100" cy="62" rx="68" ry="38" fill="none" stroke="rgba(248,113,113,0.1)" strokeWidth="5" />
                <ellipse cx="100" cy="62" rx="42" ry="22" fill="url(#seatGlow)" stroke="rgba(0,98,255,0.12)" strokeWidth="1" />
                {/* Seat marker */}
                <circle cx="62" cy="90" r="6" fill="var(--electric-bright)" opacity="0.3">
                  <animate attributeName="r" values="5;8;5" dur="2.5s" repeatCount="indefinite" />
                </circle>
                <circle cx="62" cy="90" r="3" fill="var(--electric-bright)" />
                <text x="62" y="80" textAnchor="middle" fill="var(--electric-bright)" fontSize="7" fontFamily="Space Grotesk" fontWeight="600">YOU</text>
              </svg>
            </div>
          </div>

          {/* Nearby Facilities */}
          <div className="glass glass-pad" style={{ padding: '18px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
              <MapPin size={16} style={{ color: 'var(--sunset)' }} />
              <span className="card-title">Nearby Facilities</span>
            </div>
            {[
              { name: 'Orbital Dining', loc: 'Gate 4 Left', time: '5 min', pct: 30, color: 'var(--electric-bright)' },
              { name: 'Restrooms', loc: 'Level 1 Corridor', time: '15 min', pct: 80, color: 'var(--warning)' },
            ].map((f, i) => (
              <div key={i} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '12px 0',
                borderTop: i > 0 ? '1px solid var(--border-subtle)' : 'none',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: 18 }}>{i === 0 ? '🍴' : '🚻'}</span>
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 600 }}>{f.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{f.loc}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, color: f.color }}>{f.time}</span>
                  <div className="progress-bar" style={{ width: 40 }}>
                    <div className="progress-fill" style={{ width: `${f.pct}%`, background: f.color }} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Atmosphere */}
          <div className="glass glass-pad" style={{ padding: '16px 18px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div className="stat-label" style={{ marginBottom: 4 }}>Atmosphere</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, fontWeight: 600 }}>
                  🌤 22°C · 10% Humid
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="stat-label" style={{ marginBottom: 4 }}>Crowd Flow</div>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700, color: 'var(--success)' }}>OPTIMAL</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
