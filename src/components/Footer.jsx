import { Link } from 'react-router-dom'
import { useApp } from '../store.jsx'

export default function Footer() {
  const { tr } = useApp()
  return (
    <footer className="site-footer">
      <div className="container">
        <p>
          <strong>SeaLink</strong> — Ship, Connect, Deliver
        </p>
        <p>
          <Link to="/quotes">Pricing</Link> · <Link to="/about">Help</Link> ·{' '}
          <Link to="/about">Terms</Link> · <Link to="/about">Privacy</Link> ·{' '}
          <Link to="/offices">Offices</Link>
        </p>
        <p className="demo-note" style={{ color: '#12293e' }}>
          {tr('footer_note')}
        </p>
      </div>
    </footer>
  )
}
