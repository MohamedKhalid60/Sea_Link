import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../store.jsx'
import { QUOTES } from '../data/shipments.js'

export default function Quotes() {
  const { lang, acceptQuote, selectedQuote } = useApp()
  const navigate = useNavigate()
  const [weight, setWeight] = useState(20)
  const [route, setRoute] = useState('Shanghai → Alexandria')

  // Simple transparent estimate: 2,400 EGP per ton + 12,000 base
  const estimate = 12000 + weight * 2400

  function accept(q) {
    acceptQuote(q)
    navigate('/payments')
  }

  return (
    <div className="container page">
      <h1>{lang === 'ar' ? 'الأسعار وعروض التوكيلات' : 'Quotes & Agency Offers'}</h1>
      <div className="card" style={{ marginBottom: 20 }}>
        <h2>{lang === 'ar' ? 'حاسبة التكلفة' : 'Cost Calculator'}</h2>
        <div className="grid-2">
          <div className="field">
            <label>Route</label>
            <select value={route} onChange={(e) => setRoute(e.target.value)}>
              <option>Shanghai → Alexandria</option>
              <option>Rotterdam → Damietta</option>
              <option>Alexandria → Jeddah</option>
            </select>
          </div>
          <div className="field">
            <label>Weight (tons): {weight}</label>
            <input type="range" min="1" max="50" value={weight} onChange={(e) => setWeight(Number(e.target.value))} />
          </div>
        </div>
        <p><strong>Estimated cost: {estimate.toLocaleString('en-US')} EGP</strong> — {route}</p>
      </div>
      <div className="grid-3">
        {QUOTES.map((q) => (
          <article key={q.id} className="card">
            <h3>{q.agency[lang]}</h3>
            <p className="mono">{q.ship}</p>
            <p>Sails {q.sail} · {q.transit}</p>
            <p><strong>{q.price.toLocaleString('en-US')} EGP</strong></p>
            <button className="btn" onClick={() => accept(q)}>
              {selectedQuote?.id === q.id ? '✓ Accepted' : 'Accept Quote'}
            </button>
          </article>
        ))}
      </div>
      {selectedQuote && (
        <p style={{ marginTop: 20 }}>
          <Link to="/payments" className="btn">Continue to Payment — {selectedQuote.price.toLocaleString('en-US')} EGP</Link>
        </p>
      )}
    </div>
  )
}
