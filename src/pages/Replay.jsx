import React from 'react'
import { Play, Pause, Camera, Radio, Aperture, Video, Layers } from 'lucide-react'

export default function Replay() {
  return (
    <div className="animate-in">
      <div className="page-header">
        <div className="page-header-left">
          <h1 className="page-title">Digital <span className="electric">Replay</span></h1>
          <p className="page-subtitle">
            <Radio size={14} /> Multi-angle volumetric stadium feeds
          </p>
        </div>
        <div className="page-header-right">
          <button className="btn btn-secondary"><Layers size={14} /> 3D View</button>
          <button className="btn btn-primary"><Video size={14} /> Live Sync</button>
        </div>
      </div>

      <div className="grid-3-2 mb-24 stagger">
        {/* Main Feed */}
        <div className="glass glass-pad" style={{ padding: '0px', overflow: 'hidden', position: 'relative', minHeight: '280px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-strong)', background: 'var(--obsidian-surface)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div className="status-dot"></div>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, letterSpacing: '1px' }}>CAM: NODE ALPHA</span>
            </div>
            <div style={{ fontSize: 13, color: 'var(--electric-bright)', fontFamily: 'var(--font-mono)' }}>LIVE // 04:22:15</div>
          </div>
          
          <div style={{ flex: 1, position: 'relative', background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg viewBox="0 0 400 250" style={{ width: '100%', opacity: 0.8 }}>
              <rect width="100%" height="100%" fill="none" stroke="rgba(0,98,255,0.1)" strokeWidth="1" />
              <line x1="200" y1="0" x2="200" y2="250" stroke="rgba(0,98,255,0.05)" />
              <line x1="0" y1="125" x2="400" y2="125" stroke="rgba(0,98,255,0.05)" />
              <circle cx="200" cy="125" r="40" fill="none" stroke="rgba(0,98,255,0.2)" />
              <circle cx="200" cy="125" r="4" fill="var(--electric)" />
              <polygon points="190,110 210,110 200,125" fill="var(--sunset)" opacity="0.5" />
            </svg>
            {/* Overlay Grid overlaying the main feed */}
            <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(0,98,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,98,255,0.1) 1px, transparent 1px)', backgroundSize: '40px 40px', pointerEvents: 'none', opacity: 0.2 }}></div>
          </div>

          <div style={{ padding: '16px', background: 'var(--obsidian-surface)', display: 'flex', justifyContent: 'center', gap: 20 }}>
            <button className="btn btn-ghost" style={{ borderRadius: '50%', width: 44, height: 44, padding: 0, justifyContent: 'center' }}><Pause size={18} /></button>
            <button className="btn btn-electric" style={{ borderRadius: '50%', width: 56, height: 56, padding: 0, justifyContent: 'center' }}><Play size={24} style={{ marginLeft: 4 }} /></button>
            <button className="btn btn-ghost" style={{ borderRadius: '50%', width: 44, height: 44, padding: 0, justifyContent: 'center' }}><Aperture size={18} /></button>
          </div>
        </div>

        {/* Secondary Feeds */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {[1, 2, 3].map((feed) => (
            <div key={feed} className="glass" style={{ flex: 1, position: 'relative', overflow: 'hidden', minHeight: '120px' }}>
              <div style={{ position: 'absolute', top: 10, left: 10, background: 'rgba(0,0,0,0.6)', padding: '4px 8px', borderRadius: '4px', fontSize: 10, fontFamily: 'var(--font-mono)', zIndex: 10 }}>CAM 0{feed + 1}</div>
              <div style={{ width: '100%', height: '100%', background: '#0a0c10', position: 'relative' }}>
                <div style={{ position: 'absolute', width: '200%', height: '200%', top: '-50%', left: '-50%', background: 'conic-gradient(from 0deg at 50% 50%, rgba(0,0,0,0) 0%, rgba(0,98,255,0.1) 50%, rgba(0,0,0,0) 100%)', animation: 'spin 10s linear infinite' }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
