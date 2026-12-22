import { useState } from 'react'
import { useApp } from '../store.jsx'

export default function DashboardPort() {
  const { tr } = useApp()
  const [permits, setPermits] = useState([
    { id: 'SL-2041', permit: 'Exit permit — approved' },
    { id: 'SL-2042', permit: 'Exit permit — pending' },
  ])
  return (
    <div className="container page">
      <h1>{tr('dashboard_port')}</h1>
      <p className="lead">Port operations — exit permits, berth occupancy 82%, arrivals today: 6.</p>
      <div className="card">
        <h2>Exit Permits</h2>
        <ul>
          {permits.map((p) => (
            <li key={p.id}>
              <span className="mono">{p.id}</span> — {p.permit}{' '}
              <button className="btn btn-success" style={{ padding: '6px 10px' }} onClick={() => setPermits((prev) => prev.map((x) => (x.id === p.id ? { ...x, permit: 'Exit permit — approved' } : x)))}>
                Approve
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
