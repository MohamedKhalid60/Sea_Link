import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../store.jsx'

export default function Payments() {
  const { lang, selectedQuote, pay, paid, resetPayment } = useApp()
  const [method, setMethod] = useState('card')
  const [cardNumber, setCardNumber] = useState('')
  const [error, setError] = useState('')
  const amount = paid?.quote.price ?? selectedQuote?.price ?? 86400

  function submitPayment() {
    // Demo checkout, but an empty / short card must not "succeed" silently.
    if (method === 'card' && cardNumber.replace(/\D/g, '').length < 15) {
      setError(lang === 'ar' ? 'اكتب رقم بطاقة صحيح (15 رقمًا على الأقل) — جرّب 4242 4242 4242 4242.' : 'Enter a valid card number (at least 15 digits) — try 4242 4242 4242 4242.')
      return
    }
    setError('')
    pay(method)
  }

  if (paid) {
    return (
      <div className="container page">
        <div className="card">
          <h1>✓ {lang === 'ar' ? 'تم الدفع بنجاح' : 'Payment Successful'}</h1>
          <p>Paid <strong>{paid.quote.price.toLocaleString('en-US')} EGP</strong> by {paid.method} — {paid.quote.agency[lang]}</p>
          <p>{paid.at}</p>
          <p>Receipt sent to your email. Invoice available in your dashboard.</p>
          <Link to="/dashboard" className="btn">Back to Dashboard</Link>{' '}
          <button className="btn btn-secondary" onClick={resetPayment}>
            {lang === 'ar' ? 'ادفع عرض سعر آخر' : 'Pay for Another Quote'}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="container page">
      <h1>{lang === 'ar' ? 'الدفع والفواتير' : 'Payments & Invoices'}</h1>
      <div className="card" style={{ maxWidth: 560 }}>
        <p><strong>Amount due: {amount.toLocaleString('en-US')} EGP</strong></p>
        <p>{selectedQuote ? `${selectedQuote.agency[lang]} — ${selectedQuote.ship}` : 'No quote selected — showing the demo amount (86,400 EGP). Pick a quote first.'}</p>
        <div className="field">
          <label>Payment method</label>
          <select value={method} onChange={(e) => setMethod(e.target.value)}>
            <option value="card">Card (Visa / Mastercard)</option>
            <option value="wallet">Wallet</option>
            <option value="transfer">Bank Transfer</option>
          </select>
        </div>
        {method === 'card' && (
          <div className="field"><label>Card number</label><input inputMode="numeric" value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} placeholder="4242 4242 4242 4242" /></div>
        )}
        {error && <p className="card" style={{ background: '#fbe3e3', borderColor: '#d64545' }}>{error}</p>}
        <button className="btn" onClick={submitPayment}>
          Pay {amount.toLocaleString('en-US')} EGP
        </button>{' '}
        <Link to="/quotes" className="btn btn-secondary">Back to Quotes</Link>
      </div>
    </div>
  )
}
