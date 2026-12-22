import { useApp } from '../store.jsx'

export default function DashboardBroker() {
  const { tr, contracts, updateContract } = useApp()
  return (
    <div className="container page">
      <h1>{tr('dashboard_broker')}</h1>
      <p className="lead">Incoming contract requests — accept or refuse. Your decision updates the client instantly.</p>
      <table className="table">
        <thead><tr><th>ID</th><th>Shipment</th><th>Kind</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>
          {contracts.map((c) => (
            <tr key={c.id}>
              <td data-label="ID" className="mono">{c.id}</td>
              <td data-label="Shipment">{c.shipmentName}</td>
              <td data-label="Kind">{c.kind}</td>
              <td data-label="Status">
                <span className={`badge ${c.status === 'Approved' ? 'badge-approved' : c.status === 'Refused' ? 'badge-refused' : 'badge-pending'}`}>{c.status}</span>
              </td>
              <td data-label="Actions">
                <button className="btn btn-success" style={{ padding: '8px 12px', marginInlineEnd: 8 }} onClick={() => updateContract(c.id, 'Approved')}>Accept</button>
                <button className="btn btn-danger" style={{ padding: '8px 12px' }} onClick={() => updateContract(c.id, 'Refused')}>Refuse</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
