import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useApp } from '../store.jsx'
import { OFFICES, PORTS } from '../data/offices.js'

export default function NewShipment() {
  const { tr, lang, addShipment } = useApp()
  const [params] = useSearchParams()
  const [form, setForm] = useState({ name: '', kind: 'Import', officeId: params.get('office') || 'alex', from: 'Shanghai', to: 'Alexandria', description: '' })
  const [done, setDone] = useState(null)

  function submit(e) {
    e.preventDefault()
    const id = addShipment(form)
    setDone(id)
  }

  if (done) {
    return (
      <div className="container page">
        <div className="card">
          <h1>✓ {lang === 'ar' ? 'تم إرسال طلب العقد بنجاح' : 'Contract Request Sent'}</h1>
          <p>
            {lang === 'ar' ? 'رقم التتبع الخاص بك: ' : 'Your tracking number: '}
            <strong className="mono">{done}</strong>
          </p>
          <p>{lang === 'ar' ? 'سيرد مكتب التخليص خلال 24 ساعة. يمكنك تتبع الشحنة الآن.' : 'The clearance office will reply within 24 hours. You can track your shipment now.'}</p>
          <Link to={`/tracking?id=${done}`} className="btn">Track {done}</Link>{' '}
          <Link to="/dashboard" className="btn btn-secondary">Dashboard</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container page">
      <h1>{lang === 'ar' ? 'طلب عقد / شحنة جديدة' : 'Request a Contract — New Shipment'}</h1>
      <form onSubmit={submit} className="card" style={{ maxWidth: 640 }}>
        <div className="field">
          <label>Shipment Name</label>
          <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Electronics — Alexandria" />
        </div>
        <div className="field">
          <label>Shipment Kind</label>
          <select value={form.kind} onChange={(e) => setForm({ ...form, kind: e.target.value })}>
            <option>Import</option>
            <option>Export</option>
          </select>
        </div>
        <div className="field">
          <label>Customs Clearance Office</label>
          <select value={form.officeId} onChange={(e) => setForm({ ...form, officeId: e.target.value })}>
            {OFFICES.map((o) => (
              <option key={o.id} value={o.id}>{o.name[lang]} — {o.port}</option>
            ))}
          </select>
        </div>
        <div className="grid-2">
          <div className="field">
            <label>Send Port / From</label>
            <input value={form.from} onChange={(e) => setForm({ ...form, from: e.target.value })} />
          </div>
          <div className="field">
            <label>Receive Port / To</label>
            <select value={form.to} onChange={(e) => setForm({ ...form, to: e.target.value })}>
              {PORTS.map((p) => <option key={p}>{p}</option>)}
            </select>
          </div>
        </div>
        <div className="field">
          <label>Description</label>
          <textarea rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        </div>
        <button className="btn" type="submit">{tr('send_contract')}</button>
      </form>
    </div>
  )
}
