import React, { useState } from 'react'
import { Star, MapPin, ArrowRight, Trophy, Calendar, Award, Maximize2, Info, Zap, Shield, Heart, Award as AwardIcon } from 'lucide-react'
import { exploreItems, userProfile } from '../data'

const categories = ['All', 'Food & Drink', 'Shopping', 'Services', 'Entertainment']

export default function Explore() {
  const [filter, setFilter] = useState('All')

  const filtered = filter === 'All' ? exploreItems : exploreItems.filter(i => i.category === filter)

  return (
    <div className="animate-in">
      <div className="page-header">
        <div className="page-header-left">
          <h1 className="page-title">User <span className="electric">Profile</span></h1>
          <p className="page-subtitle">
            <Shield size={14} /> VIP Membership · Tier: Platinum · Node 0-Elite
          </p>
        </div>
        <div className="page-header-right">
          <span className="pill pill-success">● Status: Active Premium</span>
        </div>
      </div>

      {/* Profile Strip - Obsidian Ether Glass Style */}
      <div className="grid-4 mb-24 stagger">
        <div className="glass glass-3d glass-pad" style={{ textAlign: 'center', padding: '24px 16px' }}>
          <div className="topbar-avatar" style={{
            width: 72, height: 72, fontSize: 24, margin: '0 auto 16px',
            boxShadow: '0 0 30px rgba(0, 98, 255, 0.3)'
          }}>
            {userProfile.avatar}
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, marginBottom: 2 }}>{userProfile.name}</div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 12, letterSpacing: '0.5px' }}>{userProfile.email}</div>
          <span className="pill pill-sunset" style={{ fontSize: 9 }}>
            <Trophy size={10} style={{ marginRight: 4 }} /> {userProfile.tier} Member
          </span>
        </div>

        <div className="glass glass-3d glass-pad" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div className="stat-large" style={{ color: 'var(--electric-bright)', marginBottom: 6 }}>{userProfile.eventsAttended}</div>
          <div className="stat-label">Events Attended</div>
        </div>

        <div className="glass glass-3d glass-pad" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div className="stat-large" style={{ color: 'var(--sunset)', marginBottom: 6 }}>{userProfile.loyaltyPoints.toLocaleString()}</div>
          <div className="stat-label">Loyalty Points</div>
        </div>

        <div className="glass glass-3d glass-pad" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div className="stat-large" style={{ color: 'var(--text-heading)', marginBottom: 6 }}>{userProfile.memberSince.split(' ')[1]}</div>
          <div className="stat-label">Member Since</div>
        </div>
      </div>

      <div className="section-label electric">Facility Discovery</div>

      {/* Featured Facility Hub */}
      <div className="grid-2-1 mb-24 stagger">
        <div className="facility-hub-card">
          <div className="facility-hub-icon">🍴</div>
          <div className="hub-tags">
            <span className="hub-tag premium">Premium Hub</span>
            <span className="hub-tag zone">Zone A-D Only</span>
          </div>
          <div className="hub-name">Elite Dining Concourse</div>
          <div className="hub-stats">
            <div className="hub-stat-item">
              <span className="stat-label">Operational</span>
              <span className="stat-mid" style={{ marginTop: 4, color: 'var(--electric-bright)' }}>12 Nodes</span>
            </div>
            <div className="hub-stat-item">
              <span className="stat-label">System Flow</span>
              <span className="stat-mid" style={{ marginTop: 4, color: 'var(--success)' }}>Optimal</span>
            </div>
          </div>
          <div className="hub-locate">Open Interactive Directory <ArrowRight size={14} /></div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {/* Proximity Stats */}
          <div className="glass glass-pad" style={{ padding: '16px 20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <span className="card-title">Proximity Alerts</span>
              <Radio size={14} style={{ color: 'var(--electric-bright)' }} />
            </div>
            <div className="insight-card info" style={{ marginBottom: 10, padding: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <Info size={14} style={{ color: 'var(--electric-bright)' }} />
                <span style={{ fontSize: 13, fontWeight: 700, fontFamily: 'var(--font-display)' }}>Main Concourse</span>
              </div>
              <p style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Queue times increasing in North Wing.</p>
            </div>
            <div className="insight-card efficiency" style={{ padding: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <Zap size={14} style={{ color: 'var(--sunset)' }} />
                <span style={{ fontSize: 13, fontWeight: 700, fontFamily: 'var(--font-display)' }}>Express Pay</span>
              </div>
              <p style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Zone B shops support NFC holographic pay.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Discovery Feed */}
      <div className="section-label">Browse Atmosphere</div>
      
      <div className="filter-tabs stagger">
        {categories.map(cat => (
          <button 
            key={cat} 
            className={`filter-tab ${filter === cat ? 'active' : ''}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid-3 mb-24 stagger">
        {filtered.slice(0, 6).map((item, i) => (
          <div className="glass glass-3d glass-pad" key={i}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
              <span style={{ fontSize: 32, filter: 'drop-shadow(0 0 10px rgba(0,0,0,0.5))' }}>{item.icon}</span>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, color: 'var(--electric-bright)' }}>{item.rating} ★</div>
                <div style={{ fontSize: 9, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1 }}>User Rating</div>
              </div>
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, marginBottom: 4 }}>{item.name}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 14 }}>
              <MapPin size={12} style={{ color: 'var(--text-muted)' }} />
              <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{item.location}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
              <span className="pill pill-electric" style={{ fontSize: 8 }}>{item.category}</span>
              <button className="btn btn-ghost" style={{ padding: '6px 12px', fontSize: 10 }}>View Details</button>
            </div>
          </div>
        ))}
      </div>

      {/* Concourse Mini-Map Section */}
      <div className="glass glass-pad mb-24">
        <div className="card-header">
          <span className="card-title">Level 01: Sub-Atmosphere Concourse</span>
          <div style={{ display: 'flex', gap: 12 }}>
             <div className="chart-legend-item"><div className="chart-legend-dot" style={{ background: 'var(--electric)' }} /> Services</div>
             <div className="chart-legend-item"><div className="chart-legend-dot" style={{ background: 'var(--sunset)' }} /> VIP Lounge</div>
          </div>
        </div>
        <div className="concourse-map" style={{ height: 200 }}>
          <div className="concourse-label">Topographic View</div>
          <svg viewBox="0 0 500 200" style={{ width: '100%', height: '100%', display: 'block' }}>
            <defs>
              <pattern id="gridEther" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(0,98,255,0.03)" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#gridEther)" />
            {/* 3D-ish path lines */}
            <path d="M 50 150 L 150 100 L 350 120 L 450 50" fill="none" stroke="var(--electric)" strokeWidth="1" strokeDasharray="4 4" opacity="0.4" />
            
            {/* Markers */}
            <circle cx="150" cy="100" r="6" fill="var(--electric)" opacity="0.5">
              <animate attributeName="r" values="5;8;5" dur="3s" repeatCount="indefinite" />
            </circle>
            <circle cx="350" cy="120" r="10" fill="var(--sunset)" opacity="0.3">
               <animate attributeName="opacity" values="0.2;0.5;0.2" dur="4s" repeatCount="indefinite" />
            </circle>
            <rect x="180" y="40" width="140" height="70" rx="8" fill="rgba(0,98,255,0.05)" stroke="var(--electric-border)" strokeWidth="1" />
            <text x="250" y="80" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-display)" letterSpacing="1">CENTRAL BOWL</text>
          </svg>
        </div>
      </div>
    </div>
  )
}
