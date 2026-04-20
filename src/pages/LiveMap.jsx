import React, { useState, useEffect } from 'react'
import { Maximize2, Layers, Radio, Eye } from 'lucide-react'
import { zones, randomize } from '../data'

export default function LiveMap() {
  const [crowdData, setCrowdData] = useState(zones.map(z => ({ ...z, crowd: z.baseCrowd })))
  const [simMode, setSimMode] = useState(false)
  const [hoveredZone, setHoveredZone] = useState(null)

  useEffect(() => {
    const interval = setInterval(() => {
      setCrowdData(prev => prev.map(z => ({ ...z, crowd: randomize(z.baseCrowd, 5) })))
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const getColor = c => c > 85 ? '#f87171' : c > 65 ? '#fbbf24' : '#34d399'
  const getStatus = c => c > 85 ? 'Critical' : c > 65 ? 'Moderate' : 'Clear'

  const positions = [
    { cx: 300, cy: 48 },
    { cx: 530, cy: 190 },
    { cx: 300, cy: 335 },
    { cx: 70, cy: 190 },
    { cx: 475, cy: 85 },
    { cx: 125, cy: 295 },
  ]

  return (
    <div className="animate-in">
      <div className="page-header">
        <div className="page-header-left">
          <h1 className="page-title">Live <span className="electric">Pulse</span></h1>
          <p className="page-subtitle">
            <Radio size={14} /> Real-time heatmapping · Animated occupancy vectors
          </p>
        </div>
        <div className="page-header-right">
          <div className="toggle-wrapper">
            <Eye size={14} />
            <span>Simulation</span>
            <div className={`toggle-track ${simMode ? 'active' : ''}`} onClick={() => setSimMode(!simMode)}>
              <div className="toggle-knob" />
            </div>
          </div>
          <span className="pill pill-success">● {crowdData.length} Zones Active</span>
        </div>
      </div>

      <div className="grid-3-2 mb-20">
        {/* 3D Interactive Stadium Map */}
        <div className="glass" style={{ padding: 0, position: 'relative' }}>
          <div className="concourse-label">
            <Layers size={10} style={{ marginRight: 4, verticalAlign: 'middle' }} />
            {simMode ? 'Simulation Mode' : 'Live Mode'}
          </div>
          <div className="card-corner"><Maximize2 size={14} /></div>

          <div style={{ perspective: '900px', overflow: 'hidden' }}>
            <svg viewBox="0 0 600 380" style={{
              width: '100%', display: 'block',
              padding: '34px 20px 14px',
              transform: simMode ? 'rotateX(12deg) scale(0.95)' : 'rotateX(5deg)',
              transformOrigin: 'center 60%',
              transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)'
            }}>
              <defs>
                <pattern id="hudGrid" width="30" height="30" patternUnits="userSpaceOnUse">
                  <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(0,98,255,0.03)" strokeWidth="0.5" />
                </pattern>
                <radialGradient id="mapGlow" cx="50%" cy="50%" r="40%">
                  <stop offset="0%" stopColor="rgba(0,98,255,0.06)" />
                  <stop offset="100%" stopColor="transparent" />
                </radialGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              <rect width="600" height="380" fill="url(#hudGrid)" />

              {/* Stadium rings */}
              <ellipse cx="300" cy="190" rx="265" ry="162" fill="none" stroke="rgba(0,98,255,0.1)" strokeWidth="2" />
              <ellipse cx="300" cy="190" rx="225" ry="138" fill="none" stroke="rgba(0,98,255,0.07)" strokeWidth="1" />
              <ellipse cx="300" cy="190" rx="185" ry="112" fill="none" stroke="rgba(0,98,255,0.05)" strokeWidth="0.8" />

              {/* Field */}
              <ellipse cx="300" cy="190" rx="110" ry="65" fill="url(#mapGlow)" stroke="rgba(0,98,255,0.15)" strokeWidth="1" />
              <line x1="300" y1="125" x2="300" y2="255" stroke="rgba(0,98,255,0.08)" strokeWidth="0.5" />
              <ellipse cx="300" cy="190" rx="22" ry="13" fill="none" stroke="rgba(0,98,255,0.08)" strokeWidth="0.5" />

              {/* Zone heatmap spots with animated rings */}
              {crowdData.map((z, i) => {
                const pos = positions[i]
                const color = getColor(z.crowd)
                const isHovered = hoveredZone === z.id
                return (
                  <g key={z.id}
                    onMouseEnter={() => setHoveredZone(z.id)}
                    onMouseLeave={() => setHoveredZone(null)}
                    style={{ cursor: 'pointer' }}
                  >
                    {/* Animated outer pulse */}
                    <circle cx={pos.cx} cy={pos.cy} r="34" fill={color} opacity="0.04" filter="url(#glow)">
                      <animate attributeName="r" values="28;38;28" dur="3.5s" repeatCount="indefinite" begin={`${i * 0.4}s`} />
                      <animate attributeName="opacity" values="0.04;0.08;0.04" dur="3.5s" repeatCount="indefinite" begin={`${i * 0.4}s`} />
                    </circle>
                    <circle cx={pos.cx} cy={pos.cy} r="20" fill={color} opacity="0.12" style={{ transition: 'all 0.6s ease' }} />
                    <circle cx={pos.cx} cy={pos.cy} r="8" fill={color} opacity={isHovered ? 0.9 : 0.5} style={{ transition: 'all 0.3s ease', filter: isHovered ? `drop-shadow(0 0 8px ${color})` : 'none' }} />
                    <circle cx={pos.cx} cy={pos.cy} r="3" fill={color} opacity="0.9" />

                    {/* Direction vectors */}
                    {simMode && (
                      <line x1={pos.cx} y1={pos.cy} x2={pos.cx + (Math.random() - 0.5) * 40} y2={pos.cy + (Math.random() - 0.5) * 30}
                        stroke={color} strokeWidth="1" opacity="0.3" strokeDasharray="4 3">
                        <animate attributeName="opacity" values="0.1;0.4;0.1" dur="2s" repeatCount="indefinite" />
                      </line>
                    )}

                    {/* Label */}
                    <text x={pos.cx} y={pos.cy - 28} textAnchor="middle" fill="var(--text-muted)"
                      fontSize="8" fontFamily="Space Grotesk" fontWeight="600" letterSpacing="1">{z.name.toUpperCase()}</text>
                    <text x={pos.cx} y={pos.cy - 16} textAnchor="middle" fill={color}
                      fontSize="15" fontFamily="Space Grotesk" fontWeight="700"
                      style={{ transition: 'all 0.6s ease' }}>{z.crowd}%</text>

                    {/* Hover tooltip */}
                    {isHovered && (
                      <g>
                        <rect x={pos.cx - 55} y={pos.cy + 14} width="110" height="34" rx="6"
                          fill="rgba(10,12,16,0.9)" stroke={color} strokeWidth="0.5" />
                        <text x={pos.cx} y={pos.cy + 28} textAnchor="middle" fill="var(--text-secondary)"
                          fontSize="8" fontFamily="Space Grotesk">Wait: {Math.round(z.crowd / 10)}min · Cap: {z.capacity.toLocaleString()}</text>
                        <text x={pos.cx} y={pos.cy + 40} textAnchor="middle" fill={color}
                          fontSize="8" fontFamily="Space Grotesk" fontWeight="600">{getStatus(z.crowd).toUpperCase()}</text>
                      </g>
                    )}
                  </g>
                )
              })}
            </svg>
          </div>
        </div>

        {/* Zone Details Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }} className="stagger">
          {crowdData.map(z => {
            const color = getColor(z.crowd)
            const status = getStatus(z.crowd)
            return (
              <div className="glass glass-3d glass-pad" key={z.id} style={{ padding: '14px 18px' }}
                onMouseEnter={() => setHoveredZone(z.id)} onMouseLeave={() => setHoveredZone(null)}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: color, boxShadow: `0 0 8px ${color}50` }} />
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 600 }}>{z.name}</span>
                  </div>
                  <span className={`pill pill-${z.crowd > 85 ? 'danger' : z.crowd > 65 ? 'warning' : 'success'}`} style={{ fontSize: 9, padding: '3px 10px' }}>
                    {status}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',  marginBottom: 8 }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 700, color, transition: 'all 0.5s ease' }}>
                    {z.crowd}%
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)' }}>
                    {Math.round(z.capacity * z.crowd / 100).toLocaleString()} / {z.capacity.toLocaleString()}
                  </span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${z.crowd}%`, background: `linear-gradient(90deg, ${color}80, ${color})` }} />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
