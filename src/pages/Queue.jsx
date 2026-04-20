import React, { useState, useEffect } from 'react'
import { Sparkles, Navigation as NavIcon, Clock, Timer } from 'lucide-react'
import { queueData, randomizeTime } from '../data'

export default function Queue() {
  const [filter, setFilter] = useState('All')
  const [queues, setQueues] = useState(
    queueData.map(q => ({ ...q, waitTime: q.baseWait, people: Math.floor(q.baseWait * 3) }))
  )
  const [aiTip, setAiTip] = useState('Try the Burger Lab at Gate 4 — only 2 min wait.')
  const [countdown, setCountdown] = useState(340) // seconds

  useEffect(() => {
    const interval = setInterval(() => {
      setQueues(prev => prev.map(q => ({
        ...q, waitTime: randomizeTime(q.baseWait, 4),
        people: Math.floor(randomizeTime(q.baseWait, 4) * (2 + Math.random() * 2)),
      })))
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const timer = setInterval(() => setCountdown(p => (p > 0 ? p - 1 : 340)), 1000)
    return () => clearInterval(timer)
  }, [])

  const categories = ['All', 'Food & Drink', 'Restrooms', 'Merchandise']
  const getLevel = w => w >= 15 ? 'High' : w >= 8 ? 'Medium' : 'Low'
  const getLevelColor = w => w >= 15 ? 'var(--danger)' : w >= 8 ? 'var(--warning)' : 'var(--success)'

  const filtered = filter === 'All' ? queues : queues.filter(q => {
    if (filter === 'Food & Drink') return ['🍔','🌮','🥤'].includes(q.icon)
    if (filter === 'Restrooms') return q.icon === '🚻'
    if (filter === 'Merchandise') return q.icon === '🛍️'
    return true
  })

  const featured = queues[2]
  const restroom = queues[5]
  const mins = Math.floor(countdown / 60)
  const secs = countdown % 60

  return (
    <div className="animate-in">
      <div className="page-header">
        <div className="page-header-left">
          <h1 className="page-title">Seat <span className="accent">Service</span></h1>
          <p className="page-subtitle">
            <Clock size={14} /> Optimization of crowd flow and wait times
          </p>
        </div>
        {/* Ready-In Countdown */}
        <div className="glass glass-pad" style={{ padding: '12px 22px', display: 'flex', alignItems: 'center', gap: 14 }}>
          <Timer size={18} style={{ color: 'var(--sunset)' }} />
          <div>
            <div className="stat-label" style={{ marginBottom: 2 }}>Ready In</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 22, fontWeight: 700, color: 'var(--sunset)' }}>
              {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
            </div>
          </div>
        </div>
      </div>

      {/* AI Banner */}
      <div className="ai-banner">
        <div className="ai-icon"><Sparkles size={18} /></div>
        <div>
          <div className="ai-label">AI Recommendation</div>
          <div className="ai-text">{aiTip}</div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="filter-tabs">
        {categories.map(cat => (
          <button key={cat} className={`filter-tab ${filter === cat ? 'active' : ''}`}
            onClick={() => setFilter(cat)}>{cat}</button>
        ))}
      </div>

      {/* Featured Row */}
      <div className="facility-featured mb-20">
        {/* 3D Food visual placeholder */}
        <div style={{
          background: 'radial-gradient(circle at 50% 60%, rgba(255,182,147,0.06) 0%, var(--obsidian-light) 70%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 260, position: 'relative'
        }}>
          <div style={{
            fontSize: 100, transform: 'perspective(400px) rotateX(-10deg) rotateY(5deg)',
            filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.5))',
            animation: 'float 4s ease-in-out infinite',
          }}>
            {featured.icon}
          </div>
          <style>{`@keyframes float { 0%,100%{transform:perspective(400px) rotateX(-10deg) rotateY(5deg) translateY(0)} 50%{transform:perspective(400px) rotateX(-10deg) rotateY(5deg) translateY(-8px)} }`}</style>
        </div>

        {/* Info */}
        <div className="facility-info">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <div>
              <div className="facility-name">{featured.name}</div>
              <div className="facility-location">Level 2 · {featured.zone}</div>
            </div>
            <span className="pill pill-live">● Live Wait</span>
          </div>
          <div className="wait-time-xl" style={{ color: getLevelColor(featured.waitTime), marginBottom: 14 }}>
            {String(featured.waitTime).padStart(2, '0')}<span className="unit">mins</span>
          </div>
          <div style={{ marginBottom: 16 }}>
            <div className="stat-label" style={{ marginBottom: 6 }}>Crowd Level</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div className="segment-indicator">
                <div className={`segment ${featured.waitTime >= 5 ? 'active' : ''}`} />
                <div className={`segment ${featured.waitTime >= 10 ? 'active' : ''}`} />
                <div className={`segment ${featured.waitTime >= 15 ? 'warn' : ''}`} />
              </div>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.8px' }}>
                {getLevel(featured.waitTime)}
              </span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn-primary" style={{ flex: 1 }}>Pre-Order Now</button>
            <button className="btn btn-secondary" style={{ width: 46, padding: 0, justifyContent: 'center' }}>
              <NavIcon size={16} />
            </button>
          </div>
        </div>

        {/* Side — Restroom */}
        <div className="facility-side">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
            <span style={{ fontSize: 32 }}>{restroom.icon}</span>
            <span className="pill pill-success" style={{ fontSize: 9 }}>Optimal</span>
          </div>
          <div className="facility-name" style={{ fontSize: 16, marginBottom: 2 }}>{restroom.name}</div>
          <div className="facility-location">Near Section 202</div>
          <div className="wait-time-xl" style={{ fontSize: 34, margin: '12px 0', color: getLevelColor(restroom.waitTime) }}>
            {String(restroom.waitTime).padStart(2, '0')}<span className="unit" style={{ fontSize: 14 }}>mins</span>
          </div>
          <div style={{ marginBottom: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
              <span className="stat-label">Capacity</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700, color: 'var(--electric-bright)' }}>14% Full</span>
            </div>
            <div className="progress-bar"><div className="progress-fill" style={{ width: '14%' }} /></div>
          </div>
          <button className="btn btn-ghost" style={{ width: '100%', justifyContent: 'center' }}>◇ Navigate</button>
        </div>
      </div>

      {/* Grid of queue cards */}
      <div className="grid-4 stagger">
        {filtered.slice(0, 8).map(q => {
          const color = getLevelColor(q.waitTime)
          return (
            <div className="glass glass-3d glass-pad" key={q.id} style={{ padding: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                <span style={{ fontSize: 28, filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))' }}>{q.icon}</span>
                <div className="segment-indicator">
                  <div className={`segment ${q.waitTime >= 5 ? (q.waitTime >= 15 ? 'danger' : 'active') : ''}`} />
                  <div className={`segment ${q.waitTime >= 10 ? (q.waitTime >= 15 ? 'danger' : 'active') : ''}`} />
                  <div className={`segment ${q.waitTime >= 15 ? 'danger' : ''}`} />
                </div>
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 600, letterSpacing: '-0.2px', marginBottom: 2 }}>{q.name}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 10 }}>{q.zone}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 700, color }}>{String(q.waitTime).padStart(2, '0')}</span>
                  <span style={{ fontSize: 11, color: 'var(--text-muted)', marginLeft: 2 }}>m</span>
                </div>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.8px', color }}>{getLevel(q.waitTime)}</span>
              </div>
              <button className="btn btn-ghost" style={{ width: '100%', justifyContent: 'center', marginTop: 10, fontSize: 10, padding: '7px 10px' }}>Pre-Order</button>
            </div>
          )
        })}
      </div>
    </div>
  )
}
