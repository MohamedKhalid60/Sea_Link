import { useState } from 'react'
import { useApp } from '../store.jsx'
import { QUOTES } from '../data/shipments.js'

export default function DashboardAgency() {
  const { tr, lang } = useApp()
  const [quotes, setQuotes] = useState(QUOTES)
  const [price, setPrice] = useState(85000)

  function sendQuote(e) {
    e.preventDefault()
    setQuotes((prev) => [...prev, { id: 'Q-' + Date.now(), agency: { en: 'Your Agency', ar: 'وكالتك' }, ship: 'MV New Route', sail: '2026-12-25', transit: '15 days', price }])
  }

  return (
    <div className="container page">
      <h1>{tr('dashboard_agency')}</h1>
      <div className="grid-2">
        <div className="card">
          <h2>Send a Quote</h2>
          <form onSubmit={sendQuote}>
            <div className="field"><label>Price (EGP)</label><input type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} /></div>
            <button className="btn" type="submit">Send Quote</button>
          </form>
        </div>
        <div className="card">
          <h2>Sailing Schedule</h2>
          <ul>
            {quotes.map((q) => (
              <li key={q.id}>{q.ship} — sails {q.sail} · {q.transit} · {q.price.toLocaleString('en-US')} EGP</li>
            ))}
          </ul>
        </div>
      </div>
      <p style={{ marginTop: 16 }}>Agency: {lang === 'ar' ? 'أرسل عروض أسعار، وحدّث جدول الإبحار.' : 'Send quotes and update the sailing schedule.'}</p>
    </div>
  )
}
