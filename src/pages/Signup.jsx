import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../store.jsx'

export default function Signup() {
  const { lang, setLoggedIn, setRole } = useApp()
  const navigate = useNavigate()
  const [role, setRoleLocal] = useState('client')
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [licence, setLicence] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')

  function submit(e) {
    e.preventDefault()
    // Both password fields were uncontrolled before: mismatched passwords
    // silently "signed up". Now they must match (and be at least 6 chars).
    if (password.length < 6) {
      setError(lang === 'ar' ? 'كلمة المرور لازم تكون 6 أحرف على الأقل.' : 'Password must be at least 6 characters.')
      return
    }
    if (password !== confirm) {
      setError(lang === 'ar' ? 'كلمتا المرور غير متطابقتين.' : 'Passwords do not match.')
      return
    }
    setError('')
    setRole(role)
    setLoggedIn(true)
    navigate('/dashboard')
  }

  return (
    <div className="container page" style={{ maxWidth: 560 }}>
      <h1>{lang === 'ar' ? 'إنشاء حساب' : 'Sign Up'}</h1>
      <form onSubmit={submit} className="card">
        <div className="field"><label>Your Name</label><input required value={name} onChange={(e) => setName(e.target.value)} /></div>
        <div className="field"><label>Company Name</label><input required value={company} onChange={(e) => setCompany(e.target.value)} /></div>
        <div className="field"><label>Role</label>
          <select value={role} onChange={(e) => setRoleLocal(e.target.value)}>
            <option value="client">Importer / Exporter</option>
            <option value="broker">Customs Broker</option>
            <option value="agency">Shipping Agency</option>
            <option value="port">Port Admin</option>
          </select>
        </div>
        <div className="field"><label>Licence / Tax Registration Number</label><input required value={licence} onChange={(e) => setLicence(e.target.value)} placeholder="e.g. 123-456-789" /></div>
        <div className="field"><label>Email or Phone</label><input required value={email} onChange={(e) => setEmail(e.target.value)} /></div>
        <div className="field"><label>Password</label><input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} /></div>
        <div className="field"><label>Confirm Password</label><input required type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} /></div>
        {error && <p style={{ color: '#a02c2c', fontWeight: 600 }}>{error}</p>}
        <button className="btn" type="submit">Sign Up</button>
        <p><Link to="/login">Already have an account? Log In</Link></p>
      </form>
    </div>
  )
}
