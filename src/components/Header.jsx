import { Link } from 'react-router-dom'
import { useApp } from '../store.jsx'

export default function Header() {
  const { lang, setLang, tr, role, setRole, loggedIn, setLoggedIn } = useApp()

  function closeMenu() {
    document.querySelector('.main-nav')?.classList.remove('open')
  }

  return (
    <header className="site-header">
      <div className="container">
        <Link to="/" className="logo" onClick={closeMenu}>
          ⚓ SeaLink
          <small>SHIP, CONNECT, DELIVER</small>
        </Link>
        <button
          className="hamburger"
          aria-label="Menu"
          onClick={() => document.querySelector('.main-nav')?.classList.toggle('open')}
        >
          ☰
        </button>
        <nav className="main-nav">
          <Link to="/" onClick={closeMenu}>{tr('nav_home')}</Link>
          <Link to="/offices" onClick={closeMenu}>{tr('nav_offices')}</Link>
          <Link to="/tracking" onClick={closeMenu}>{tr('nav_track')}</Link>
          <Link to="/new-shipment" onClick={closeMenu}>{tr('nav_new')}</Link>
          <Link to="/dashboard" onClick={closeMenu}>{tr('nav_dashboard')}</Link>
          <Link to="/quotes" onClick={closeMenu}>{tr('nav_quotes')}</Link>
          <Link to="/ports" onClick={closeMenu}>{tr('nav_ports')}</Link>
          <Link to="/about" onClick={closeMenu}>{tr('nav_about')}</Link>
          <Link to="/contact" onClick={closeMenu}>{tr('nav_contact')}</Link>
        </nav>
        <div className="header-actions">
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            aria-label="Role"
            style={{ padding: '6px', borderRadius: 8 }}
          >
            <option value="client">Client</option>
            <option value="broker">Broker</option>
            <option value="agency">Agency</option>
            <option value="port">Port</option>
          </select>
          <button className="lang-btn" onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}>
            {lang === 'ar' ? 'EN' : 'عربي'}
          </button>
          {loggedIn ? (
            <button className="lang-btn" onClick={() => setLoggedIn(false)}>
              {tr('logout')}
            </button>
          ) : (
            <Link to="/login" className="btn" style={{ padding: '8px 14px' }}>
              {tr('login')}
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
