import { Link } from 'react-router-dom'
import { useApp } from '../store.jsx'
import { OFFICES } from '../data/offices.js'

export default function Home() {
  const { tr, lang } = useApp()
  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>{tr('hero_title')}</h1>
          <p>{tr('hero_text')}</p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 20 }}>
            <Link to="/new-shipment" className="btn">{tr('hero_cta1')}</Link>
            <Link to="/offices" className="btn btn-secondary" style={{ color: '#fff', background: 'transparent', borderColor: '#fff' }}>
              {tr('hero_cta2')}
            </Link>
          </div>
        </div>
      </section>
      <div className="container page">
        <h2>{lang === 'ar' ? 'مكاتب التخليص الجمركي' : 'Customs Clearance Offices'}</h2>
        <p className="lead">
          {lang === 'ar'
            ? 'ابحث عن مكتب تخليص في ميناء مصري، وقارن الخدمات، واطلب عقداً في دقائق.'
            : 'Find a clearance office at an Egyptian port, compare services, and request a contract in minutes.'}
        </p>
        <div className="grid-3">
          {OFFICES.slice(0, 3).map((o) => (
            <article key={o.id} className="card">
              <h3>{o.name[lang]}</h3>
              <p>{o.country} — {o.port}</p>
              <p><span className="badge badge-success">Verified</span> {o.services.join(' · ')}</p>
              <Link to="/offices" className="btn">{tr('request_contract')}</Link>
            </article>
          ))}
        </div>
        <h2 style={{ marginTop: 40 }}>{lang === 'ar' ? 'كيف تعمل المنصة؟' : 'How It Works'}</h2>
        <ol>
          <li>{lang === 'ar' ? 'أنشئ شحنة واطلب عقداً من مكتب تخليص.' : 'Create a shipment and request a contract from a clearance office.'}</li>
          <li>{lang === 'ar' ? 'قارن عروض التوكيلات الملاحية واختر الأنسب.' : 'Compare shipping agency quotes and pick the best.'}</li>
          <li>{lang === 'ar' ? 'ارفع المستندات وتابع التخليص والتتبع حتى التسليم.' : 'Upload documents and follow clearance and tracking until delivery.'}</li>
          <li>{lang === 'ar' ? 'ادفع إلكترونياً واحصل على الفاتورة.' : 'Pay online and get your invoice.'}</li>
        </ol>
      </div>
    </>
  )
}
