import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './AuthContext'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import LiveMap from './pages/LiveMap'
import Navigation from './pages/Navigation'
import Queue from './pages/Queue'
import Ticket from './pages/Ticket'
import Explore from './pages/Explore'
import Replay from './pages/Replay'
import Login from './pages/Login'
import Chatbot from './components/Chatbot'

function App() {
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2800)
    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return (
      <div className="boot-terminal">
        <div className="boot-grid"></div>
        <div className="boot-content">
          <div className="boot-logo">Stadium Flow</div>
          <div className="boot-status">
            <div className="boot-bar">
              <div className="boot-fill"></div>
            </div>
            <div className="boot-text">STADIUM FLOW // SYSTEM INITIALIZED</div>
            <div className="boot-sub">SYNCHRONIZING SENSOR NETWORK... OK</div>
          </div>
        </div>
        <div className="boot-scanline"></div>
      </div>
    )
  }

  return (
    <>
      <Routes>
        <Route path="/login" element={<Navigate to="/" replace />} />
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="map" element={<LiveMap />} />
          <Route path="queue" element={<Queue />} />
          <Route path="replay" element={<Replay />} />
          <Route path="ticket" element={<Ticket />} />
        </Route>
      </Routes>
      <Chatbot />
    </>
  )
}

export default App
