import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../store.jsx'

export default function Login() {
  const { lang, setLoggedIn, setRole } = useApp()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  function submit(e) {
    e.preventDefault()
    setLoggedIn(true)
    navigate('/dashboard')
  }

  return (
    <div className="container page" style={{ maxWidth: 520 }}>
      <h1>{lang === 'ar' ? 'تسجيل الدخول' : 'Log In'}</h1>
      <form onSubmit={submit} className="card">
        <div className="field"><label>Email or Phone</label><input required type="text" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" /></div>
        <div className="field"><label>Password</label><input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} /></div>
        <div className="field"><label>Role (demo)</label>
          <select onChange={(e) => setRole(e.target.value)} defaultValue="client">
            <option value="client">Importer / Exporter</option>
            <option value="broker">Customs Broker</option>
            <option value="agency">Shipping Agency</option>
            <option value="port">Port Admin</option>
          </select>
        </div>
        <button className="btn" type="submit">Log In</button>
        <p><Link to="/forgot-password">Forgot Your Password?</Link> · <Link to="/signup">Sign Up</Link></p>
      </form>
    </div>
  )
}
