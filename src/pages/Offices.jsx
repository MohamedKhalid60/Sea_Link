import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../store.jsx'
import { OFFICES, PORTS } from '../data/offices.js'

export default function Offices() {
  const { tr, lang } = useApp()
  const [q, setQ] = useState('')
  const [country, setCountry] = useState('')
  const [port, setPort] = useState('')

  const list = OFFICES.filter((o) => {
    const name = o.name[lang].toLowerCase()
    return (
      (!q || name.includes(q.toLowerCase())) &&
      (!country || o.country === country) &&
      (!port || o.port === port)
    )
  })

  return (
    <div className="container page">
      <h1>{tr('nav_offices')}</h1>
      <p className="lead">Egyptian offices. Jeddah is shown as cross-border, not as an Egyptian office.</p>
      <div className="grid-3" style={{ marginBottom: 20 }}>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={tr('search_offices')} />
        <select value={country} onChange={(e) => setCountry(e.target.value)}>
          <option value="">{tr('all_countries')}</option>
          <option>Egypt</option>
          <option>Saudi Arabia</option>
        </select>
        <select value={port} onChange={(e) => setPort(e.target.value)}>
          <option value="">{tr('all_ports')}</option>
          {PORTS.map((p) => (
            <option key={p} value={`${p} Port`}>{p} Port</option>
          ))}
        </select>
      </div>
      {list.length === 0 && <p className="card">No offices match your search. Try clearing the filters.</p>}
      <div className="grid-3">
        {list.map((o) => (
          <article key={o.id} className="card">
            <h3>{o.name[lang]}</h3>
            <p>{o.country} — {o.port}</p>
            {o.crossBorder && <p><span className="badge badge-info">Cross-border — Saudi Arabia</span></p>}
            <p><span className="badge badge-success">Verified</span> {o.services.join(' · ')}</p>
            <Link to={`/new-shipment?office=${o.id}`} className="btn">{tr('request_contract')}</Link>
          </article>
        ))}
      </div>
      <p className="demo-note" style={{ marginTop: 24 }}>{tr('footer_note')}</p>
    </div>
  )
}
