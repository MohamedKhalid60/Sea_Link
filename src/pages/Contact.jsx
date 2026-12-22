import { useState } from 'react'
import { useApp } from '../store.jsx'

export default function Contact() {
  const { lang } = useApp()
  const [sent, setSent] = useState(false)
  return (
    <div className="container page">
      <h1>{lang === 'ar' ? 'تواصل معنا' : 'Contact Us'}</h1>
      <div className="grid-2">
        <div className="card">
          <h2>{lang === 'ar' ? 'يسعدنا أن نسمع منك' : 'We would love to hear from you.'}</h2>
          <p><strong>Visit Us (demo placeholder — replace with real details):</strong><br />Alexandria, Egypt</p>
          <p><strong>Phone (demo):</strong> <span className="mono">+20 100 000 0000</span></p>
          <p><strong>Email (demo):</strong> hello@sealink.example</p>
        </div>
        <div className="card">
          {sent ? (
            <p>✓ {lang === 'ar' ? 'تم إرسال رسالتك، سنرد عليك قريباً.' : 'Message sent — we will reply soon.'}</p>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
              <div className="field"><label>Name</label><input required /></div>
              <div className="field"><label>Email</label><input required type="email" /></div>
              <div className="field"><label>Message</label><textarea required rows={4} /></div>
              <button className="btn" type="submit">Send Message</button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
