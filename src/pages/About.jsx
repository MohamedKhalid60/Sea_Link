import { useApp } from '../store.jsx'

export default function About() {
  const { lang } = useApp()
  return (
    <div className="container page">
      <h1>{lang === 'ar' ? 'من نحن' : 'About Us'}</h1>
      <p>
        {lang === 'ar'
          ? 'SeaLink منصة وسيطة تربط صناعة الشحن في مكان واحد: المستوردون والمصدّرون، ومكاتب التخليص الجمركي، والتوكيلات الملاحية، وإدارات الموانئ.'
          : 'SeaLink connects the shipping industry through one integrated platform: importers and exporters, customs clearance offices, shipping agencies and port management.'}
      </p>
      <div className="grid-3">
        <div className="card"><h3>100+</h3><p>Ports &amp; Destinations</p></div>
        <div className="card"><h3>500+</h3><p>Active Partners</p></div>
        <div className="card"><h3>10,000+</h3><p>Shipments / Month</p></div>
      </div>
      <p style={{ marginTop: 24 }}><strong>Ship, Connect, Deliver.</strong></p>
    </div>
  )
}
