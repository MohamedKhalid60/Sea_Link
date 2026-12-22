import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useApp } from '../store.jsx'
import { TRACKING_STAGES } from '../data/shipments.js'

export default function Tracking() {
  const { tr, lang, shipments } = useApp()
  const [params] = useSearchParams()
  // Deep-link: /tracking?id=SL-xxxx (used by the New Shipment success screen).
  // Falls back to the demo SL-2041 when opened directly.
  const paramId = params.get('id') || 'SL-2041'
  const [input, setInput] = useState(paramId)
  const [id, setId] = useState(paramId)
  useEffect(() => {
    setInput(paramId)
    setId(paramId)
  }, [paramId])
  const shipment = shipments.find((s) => s.id.toLowerCase() === id.trim().toLowerCase())

  return (
    <div className="container page">
      <h1>{tr('tracking_title')}</h1>
      <form
        onSubmit={(e) => { e.preventDefault(); setId(input) }}
        style={{ display: 'flex', gap: 10, marginBottom: 20 }}
      >
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder={tr('tracking_ph')} style={{ flex: 1, padding: 10 }} />
        <button className="btn" type="submit">{tr('track')}</button>
      </form>
      {!shipment && <p className="card">Shipment <span className="mono">{id}</span> not found. Try SL-2041.</p>}
      {shipment && (
        <div className="card">
          <h2><span className="mono">{shipment.id}</span> — {shipment.name}</h2>
          <p>{shipment.from} → {shipment.to} · {shipment.kind} · {shipment.status}</p>
          <ol className="timeline">
            {TRACKING_STAGES.map((stage, i) => {
              const n = i + 1
              const cls = n < shipment.stage ? 'done' : n === shipment.stage ? 'now' : ''
              return (
                <li key={n} className={cls}>
                  <span className="dot">{n < shipment.stage ? '✓' : n}</span>
                  <div>
                    <strong>{stage[lang]}</strong>
                    <div>{n < shipment.stage ? (lang === 'ar' ? 'اكتملت' : 'Completed') : n === shipment.stage ? (lang === 'ar' ? 'جارية الآن' : 'In progress now') : (lang === 'ar' ? 'لم تبدأ بعد' : 'Not started yet')}</div>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      )}
    </div>
  )
}
