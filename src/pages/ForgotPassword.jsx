import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../store.jsx'

export default function ForgotPassword() {
  const { lang } = useApp()
  const [sent, setSent] = useState(false)
  return (
    <div className="container page" style={{ maxWidth: 520 }}>
      <h1>{lang === 'ar' ? 'نسيت كلمة المرور؟' : 'Forgot Your Password?'}</h1>
      {sent ? (
        <div className="card"><p>✓ {lang === 'ar' ? 'أرسلنا رابط إعادة التعيين إلى بريدك.' : 'We sent a reset link to your email.'}</p><Link to="/login" className="btn">Back to Log In</Link></div>
      ) : (
        <form className="card" onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
          <div className="field"><label>Email</label><input required type="email" placeholder="you@company.com" /></div>
          <button className="btn" type="submit">Send Reset Link</button>
        </form>
      )}
    </div>
  )
}
