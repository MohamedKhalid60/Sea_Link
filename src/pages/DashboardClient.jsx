import { Link } from 'react-router-dom'
import { useApp } from '../store.jsx'

function ShipmentTable() {
  const { shipments } = useApp()
  return (
    <table className="table">
      <thead><tr><th>ID</th><th>Shipment</th><th>Route</th><th>Status</th></tr></thead>
      <tbody>
        {shipments.map((s) => (
          <tr key={s.id}>
            <td data-label="ID" className="mono">{s.id}</td>
            <td data-label="Shipment">{s.name}</td>
            <td data-label="Route">{s.from} → {s.to}</td>
            <td data-label="Status"><span className="badge badge-info">{s.status}</span></td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default function DashboardClient() {
  const { tr, contracts } = useApp()
  return (
    <div className="container page">
      <h1>{tr('dashboard_client')}</h1>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 20 }}>
        <Link to="/new-shipment" className="btn">New Shipment</Link>
        <Link to="/tracking" className="btn btn-secondary">Track</Link>
        <Link to="/documents" className="btn btn-secondary">Documents</Link>
        <Link to="/quotes" className="btn btn-secondary">Quotes</Link>
      </div>
      <h2>Your Shipments</h2>
      <ShipmentTable />
      <h2 style={{ marginTop: 32 }}>Your Contracts</h2>
      <ul>
        {contracts.map((c) => (
          <li key={c.id}>{c.id} — {c.shipmentName} — <span className={`badge ${c.status === 'Approved' ? 'badge-approved' : c.status === 'Refused' ? 'badge-refused' : 'badge-pending'}`}>{c.status}</span></li>
        ))}
      </ul>
    </div>
  )
}
