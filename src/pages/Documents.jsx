import { useState } from 'react'
import { useApp } from '../store.jsx'
import { REQUIRED_DOCS } from '../data/shipments.js'

export default function Documents() {
  const { lang } = useApp()
  const [uploaded, setUploaded] = useState([
    { id: 'demo-1', name: 'Commercial Invoice.pdf', status: 'Verified' },
    { id: 'demo-2', name: 'Packing List.pdf', status: 'Pending review' },
  ])

  function onFile(e) {
    const f = e.target.files?.[0]
    // Unique key per upload (not the filename): uploading "Commercial Invoice.pdf"
    // again used to collide with the demo row and warn / render wrongly.
    // Resetting the input also lets the same file be chosen a second time.
    if (f) setUploaded((prev) => [...prev, { id: `${Date.now()}-${prev.length}`, name: f.name, status: 'Pending review' }])
    e.target.value = ''
  }

  return (
    <div className="container page">
      <h1>{lang === 'ar' ? 'المستندات' : 'Documents'}</h1>
      <div className="grid-2">
        <div className="card">
          <h2>{lang === 'ar' ? 'رفع مستند' : 'Upload a Document'}</h2>
          <input type="file" onChange={onFile} />
          <ul>
            {uploaded.map((d) => (
              <li key={d.id}>{d.name} — <span className="badge badge-pending">{d.status}</span></li>
            ))}
          </ul>
        </div>
        <div className="card">
          <h2>{lang === 'ar' ? 'المستندات المطلوبة' : 'Required Documents'}</h2>
          <ul>
            {REQUIRED_DOCS.map((d) => <li key={d}>{d}</li>)}
          </ul>
        </div>
      </div>
    </div>
  )
}
