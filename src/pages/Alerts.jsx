import React, { useState, useEffect } from 'react'
import { AlertTriangle, Info, Zap, Filter, CheckCheck, ArrowUpRight, Shield, Radio } from 'lucide-react'
import { alertsData } from '../data'

export default function Alerts() {
  const [alerts, setAlerts] = useState(alertsData)

  useEffect(() => {
    const interval = setInterval(() => {
      setAlerts(prev => [...prev].sort(() => Math.random() - 0.5).map((a, i) => ({
        ...a, id: i + 1,
        time: ['Just now','1m ago','3m ago','5m ago','8m ago','11:15','13:58','14:22','10m ago','12m ago'][i] || a.time,
      })))
    }, 7000)
    return () => clearInterval(interval)
  }, [])

  const critical = alerts.filter(a => a.type === 'critical')
  const warnings = alerts.filter(a => a.type === 'warning')
  const info = alerts.filter(a => a.type === 'info' || a.type === 'success')

  return (
    <div className="animate-in">
      <div className="page-header">
        <div className="page-header-left">
          <h1 className="page-title">System <span className="accent">Alerts</span></h1>
          <p className="page-subtitle">
            <Shield size={14} /> Monitoring perimeter dynamics, structural integrity, and kinetic flow
          </p>
        </div>
        <div className="page-header-right">
          <button className="btn btn-secondary"><Filter size={14} /> Filter</button>
          <button className="btn btn-primary"><CheckCheck size={14} /> Mark All Read</button>
        </div>
      </div>

      <div className="grid-3-2 mb-24">
        {/* Left — Critical Operations */}
        <div>
          <div className="section-label">Critical Operations</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }} className="stagger">
            {critical.map((alert, i) => (
              <div className="alert-block critical" key={alert.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <AlertTriangle size={18} style={{ color: 'var(--danger)' }} />
                    <h3 className="alert-heading" style={{ marginBottom: 0 }}>{alert.title}</h3>
                  </div>
                  <span className="alert-timestamp">{alert.time}</span>
                </div>
                <div className="alert-tag critical">Threshold Exceeded · {alert.zone}</div>
                <p className="alert-body" style={{ marginTop: 8 }}>{alert.message}</p>
                {i === 0 && (
                  <div className="alert-actions">
                    <button className="alert-action-btn danger">Deploy Security</button>
                    <button className="alert-action-btn secondary">Gate Lockdown</button>
                  </div>
                )}
              </div>
            ))}

            {/* Evacuation Block */}
            <div className="glass glass-pad" style={{ display: 'flex', gap: 20 }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <Radio size={16} style={{ color: 'var(--danger)' }} />
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 600 }}>Emergency Evacuation Practice</h3>
                </div>
                <div className="alert-tag info" style={{ marginBottom: 10 }}>Active Simulation · All Sectors</div>
                <p className="alert-body">
                  Full stadium evacuation simulation scheduled for T-minus 15 minutes. 
                  Ensure all HUD units are synced to the primary orbital heartbeat.
                </p>
              </div>
              <div style={{
                width: 130, height: 100, borderRadius: 'var(--radius-md)',
                background: 'var(--obsidian-light)', border: '1px solid var(--border)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', flexShrink: 0
              }}>
                <svg viewBox="0 0 130 100" style={{ width: '100%', height: '100%' }}>
                  <defs>
                    <radialGradient id="evacGlow" cx="50%" cy="50%" r="40%">
                      <stop offset="0%" stopColor="rgba(0,98,255,0.08)" />
                      <stop offset="100%" stopColor="transparent" />
                    </radialGradient>
                  </defs>
                  <ellipse cx="65" cy="50" rx="48" ry="32" fill="url(#evacGlow)" stroke="rgba(0,98,255,0.15)" strokeWidth="1" />
                  <ellipse cx="65" cy="50" rx="30" ry="18" fill="none" stroke="rgba(0,98,255,0.1)" strokeWidth="0.5" />
                  <circle cx="65" cy="50" r="4" fill="var(--electric)" opacity="0.5">
                    <animate attributeName="r" values="3;6;3" dur="2s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.3;0.7;0.3" dur="2s" repeatCount="indefinite" />
                  </circle>
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Right — Warnings + Info */}
        <div>
          <div className="section-label sunset">Warnings</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }} className="stagger">
            {warnings.map(alert => (
              <div className="alert-block warning" key={alert.id} style={{ padding: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Zap size={14} style={{ color: 'var(--sunset)' }} />
                    <span className="alert-tag warning" style={{ marginBottom: 0 }}>{alert.time}</span>
                  </div>
                </div>
                <h4 style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 600, marginBottom: 6 }}>{alert.title}</h4>
                <p className="alert-body" style={{ fontSize: 12 }}>{alert.message}</p>
              </div>
            ))}
          </div>

          <div className="section-label electric">Informational</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }} className="stagger">
            {info.map(alert => (
              <div className={`alert-block ${alert.type}`} key={alert.id} style={{ padding: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 , marginBottom: 6 }}>
                  <Info size={14} style={{ color: 'var(--electric-bright)' }} />
                  <span className="alert-tag info" style={{ marginBottom: 0 }}>
                    {alert.type === 'success' ? 'Staff Shift' : 'System Update'}
                  </span>
                </div>
                <h4 style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 600, marginBottom: 6 }}>{alert.title}</h4>
                <p className="alert-body" style={{ fontSize: 12 }}>{alert.message}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom — Telemetry */}
      <div className="grid-2 stagger">
        <div className="glass glass-pad">
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, letterSpacing: '-0.3px', marginBottom: 18 }}>
            Live Perimeter Telemetry
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="stat-label">Crowd Density</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 700, color: 'var(--danger)' }}>High (88%)</span>
            </div>
            <div className="progress-bar"><div className="progress-fill red" style={{ width: '88%' }} /></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="stat-label">Gate Latency</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 700, color: 'var(--electric-bright)' }}>Low (1.2s)</span>
            </div>
            <div className="progress-bar"><div className="progress-fill" style={{ width: '15%' }} /></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="stat-label">Response Time</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 700, color: 'var(--success)' }}>Optimal (0.8s)</span>
            </div>
            <div className="progress-bar"><div className="progress-fill green" style={{ width: '10%' }} /></div>
          </div>
        </div>

        <div className="glass" style={{ padding: 0, position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 180 }}>
          <div style={{ position: 'absolute', top: 14, right: 16 }}>
            <span className="pill pill-sunset" style={{ fontSize: 9 }}>● Sector 7-G Focus</span>
          </div>
          <svg viewBox="0 0 300 140" style={{ width: '100%', opacity: 0.6 }}>
            <defs>
              <radialGradient id="telGlow" cx="50%" cy="50%" r="35%">
                <stop offset="0%" stopColor="rgba(0,98,255,0.06)" />
                <stop offset="100%" stopColor="transparent" />
              </radialGradient>
            </defs>
            <ellipse cx="150" cy="70" rx="120" ry="55" fill="none" stroke="rgba(0,98,255,0.08)" strokeWidth="1" />
            <ellipse cx="150" cy="70" rx="85" ry="38" fill="url(#telGlow)" stroke="rgba(0,98,255,0.12)" strokeWidth="0.5" />
            <ellipse cx="150" cy="70" rx="50" ry="22" fill="none" stroke="rgba(0,98,255,0.06)" strokeWidth="0.5" />
            <circle cx="150" cy="70" r="3" fill="var(--electric)" opacity="0.6">
              <animate attributeName="r" values="2;5;2" dur="3s" repeatCount="indefinite" />
            </circle>
          </svg>
        </div>
      </div>
    </div>
  )
}
