// Simulated real-time data for StadiumFlow

export const zones = [
  { id: 'A', name: 'Sector Alpha', capacity: 12000, baseCrowd: 78, color: '#0062ff' },
  { id: 'B', name: 'East Nexus', capacity: 8500, baseCrowd: 62, color: '#3b8bff' },
  { id: 'C', name: 'South Perimeter', capacity: 15000, baseCrowd: 91, color: '#ffb693' },
  { id: 'D', name: 'West Vector', capacity: 9000, baseCrowd: 45, color: '#22d3ee' },
  { id: 'E', name: 'Elite Lounge', capacity: 2000, baseCrowd: 85, color: '#a78bfa' },
  { id: 'F', name: 'Vortex Dining', capacity: 5000, baseCrowd: 72, color: '#10b981' },
]

export const queueData = [
  { id: 1, name: 'Gate A Entry', baseWait: 12, icon: '🚪', zone: 'Sector Alpha' },
  { id: 2, name: 'Gate B Entry', baseWait: 8, icon: '🚪', zone: 'East Nexus' },
  { id: 3, name: 'Bistro Elite', baseWait: 18, icon: '🍔', zone: 'Vortex Dining' },
  { id: 4, name: 'Taco Fusion', baseWait: 14, icon: '🌮', zone: 'Vortex Dining' },
  { id: 5, name: 'Ether Merchandise', baseWait: 22, icon: '🛍️', zone: 'East Nexus' },
  { id: 6, name: 'Refresh Block Alpha', baseWait: 6, icon: '🚻', zone: 'Sector Alpha' },
  { id: 7, name: 'Refresh Block Beta', baseWait: 4, icon: '🚻', zone: 'South Perimeter' },
  { id: 8, name: 'VIP Portal', baseWait: 3, icon: '⭐', zone: 'Elite Lounge' },
  { id: 9, name: 'Liquid Fuel', baseWait: 10, icon: '🥤', zone: 'West Vector' },
  { id: 10, name: 'Gravity Parking', baseWait: 15, icon: '🅿️', zone: 'South Perimeter' },
]

export const alertsData = [
  { id: 1, type: 'critical', title: 'Density Overflow', message: 'South Perimeter at 95% threshold. Rerouting kinetic flow.', time: '2 min ago', zone: 'South Perimeter' },
  { id: 2, type: 'warning', title: 'Latency Spike', message: 'Bistro Elite wait time exceeds 20 standard intervals.', time: '5 min ago', zone: 'Vortex Dining' },
  { id: 3, type: 'info', title: 'Nexus Portal Active', message: 'Additional gate synchronized for optimized entry.', time: '8 min ago', zone: 'East Nexus' },
  { id: 4, type: 'critical', title: 'Bio-Signature Alert', message: 'Medical response unit dispatched to Node C-12.', time: '10 min ago', zone: 'South Perimeter' },
  { id: 5, type: 'warning', title: 'Atmospheric Shift', message: 'Precipitation detected. Synchronizing roof shields.', time: '12 min ago', zone: 'Global' },
  { id: 6, type: 'info', title: 'VIP Synchronization', message: 'Elite guests docked at Gate E. Escort protocols active.', time: '15 min ago', zone: 'Elite Lounge' },
  { id: 7, type: 'success', title: 'Flow Optimized', message: 'Refresh Block Alpha restored to baseline capacity.', time: '18 min ago', zone: 'Sector Alpha' },
  { id: 8, type: 'warning', title: 'Grid Saturation', message: 'Parking Lot B fully occupied. Redirect to Lot C.', time: '20 min ago', zone: 'South Perimeter' },
  { id: 9, type: 'info', title: 'Interval Transition', message: 'Preparing for global crowd vector shift.', time: '22 min ago', zone: 'Global' },
  { id: 10, type: 'success', title: 'Density Equalized', message: 'Sector Alpha crowd levels back to equilibrium.', time: '25 min ago', zone: 'Sector Alpha' },
]

export const navigationRoutes = [
  { id: 1, from: 'Entry Point', to: 'North Sector', distance: '250m', time: '4 min', path: ['Portal A', 'Corridor 01', 'Node N1', 'North Sector'] },
  { id: 2, from: 'Hangar A', to: 'Dining Vortex', distance: '180m', time: '3 min', path: ['Hangar Exit', 'Vector W2', 'Dining Vortex'] },
  { id: 3, from: 'Portal B', to: 'Elite Lounge', distance: '320m', time: '5 min', path: ['Portal B', 'Nexus East', 'Grav-Lift', 'Elite Tier'] },
  { id: 4, from: 'South Perimeter', to: 'Refresh Nodes', distance: '80m', time: '1 min', path: ['Section S', 'Vector S2', 'Refresh Node B'] },
  { id: 5, from: 'West Vector', to: 'Ether Shop', distance: '150m', time: '2 min', path: ['West Vector', 'Central Hub', 'Ether Terminal'] },
]

export const ticketInfo = {
  eventName: 'Obsidian Cup Final 2026',
  venue: 'Ether Stadium',
  date: 'April 20, 2026',
  time: '19:30 GST',
  gate: 'Portal A',
  section: 'Sector Alpha',
  row: 'ELITE-12',
  seat: '024',
  ticketId: 'SF-X-78432-B',
  holder: 'Alex Johnson',
  type: 'Platinum',
  price: '$185.00',
  barcode: '||||| |||| ||||| |||||| |||||',
}

export const exploreItems = [
  { id: 1, category: 'Food & Drink', name: 'Ether Grill', rating: 4.5, distance: '50m', status: 'Active', icon: '🍖' },
  { id: 2, category: 'Food & Drink', name: 'Pulse Pizza', rating: 4.2, distance: '120m', status: 'Active', icon: '🍕' },
  { id: 3, category: 'Food & Drink', name: 'Liquid Fusion', rating: 4.7, distance: '80m', status: 'Busy', icon: '🧃' },
  { id: 4, category: 'Shopping', name: 'Apparel Nexus', rating: 4.8, distance: '200m', status: 'Active', icon: '👕' },
  { id: 5, category: 'Shopping', name: 'Digital Souvenirs', rating: 4.0, distance: '180m', status: 'Active', icon: '🎁' },
  { id: 6, category: 'Services', name: 'Bio-Response', rating: 5.0, distance: '100m', status: 'Active', icon: '🏥' },
  { id: 7, category: 'Services', name: 'Asset Retrieval', rating: 4.3, distance: '300m', status: 'Active', icon: '📦' },
  { id: 8, category: 'Entertainment', name: 'Atmospheric Hub', rating: 4.6, distance: '150m', status: 'Live', icon: '🎉' },
  { id: 9, category: 'Entertainment', name: 'Memory Capture', rating: 4.4, distance: '90m', status: 'Active', icon: '📸' },
]

export const userProfile = {
  name: 'Alex Johnson',
  email: 'alex.j@stadiumflow.ai',
  avatar: '👤',
  memberSince: 'Era 2024',
  eventsAttended: 23,
  loyaltyPoints: 4580,
  tier: 'Platinum',
}

// Helper to add random variation
export function randomize(base, variance = 5) {
  return Math.max(0, Math.min(100, base + Math.floor(Math.random() * variance * 2) - variance))
}

export function randomizeTime(base, variance = 3) {
  return Math.max(1, base + Math.floor(Math.random() * variance * 2) - variance)
}
