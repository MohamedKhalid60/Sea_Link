import { useApp } from '../store.jsx'
import { PORTS } from '../data/offices.js'

export default function Ports() {
  const { lang } = useApp()
  return (
    <div className="container page">
      <h1>{lang === 'ar' ? 'الموانئ المصرية' : 'Egyptian Ports'}</h1>
      <div className="grid-3">
        {PORTS.map((p) => (
          <article key={p} className="card"><h3>{p} Port</h3><p>{lang === 'ar' ? 'ميناء مصري — خدمات تخليص وشحن وتخزين.' : 'Egyptian port — clearance, shipping and warehousing services.'}</p></article>
        ))}
      </div>
    </div>
  )
}
