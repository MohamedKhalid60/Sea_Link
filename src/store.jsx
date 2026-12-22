import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { DEFAULT_LANG, t } from './i18n.js'
import { INITIAL_CONTRACTS, INITIAL_SHIPMENTS, QUOTES } from './data/shipments.js'

const AppContext = createContext(null)

export function useApp() {
  return useContext(AppContext)
}

export function AppProvider({ children }) {
  // Remember the user's language choice across reloads; default is English.
  const [lang, setLangState] = useState(() => {
    try {
      return localStorage.getItem('sealink-lang') === 'ar' ? 'ar' : DEFAULT_LANG
    } catch {
      return DEFAULT_LANG
    }
  })
  const [role, setRole] = useState('client')
  const [loggedIn, setLoggedIn] = useState(false)
  const [shipments, setShipments] = useState(INITIAL_SHIPMENTS)
  const [contracts, setContracts] = useState(INITIAL_CONTRACTS)
  const [selectedQuote, setSelectedQuote] = useState(null)
  const [paid, setPaid] = useState(null)

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    try {
      localStorage.setItem('sealink-lang', lang)
    } catch {
      // Private mode / storage unavailable — language still works for this session.
    }
  }, [lang])

  function setLang(next) {
    setLangState(next === 'ar' ? 'ar' : 'en')
  }

  function addShipment(form) {
    // Unique tracking number — never reuse SL-2041 / SL-2042 or an earlier one.
    let id
    do {
      id = 'SL-' + Math.floor(2000 + Math.random() * 8000)
    } while (shipments.some((s) => s.id === id))
    const shipment = {
      id,
      name: form.name,
      kind: form.kind,
      officeId: form.officeId,
      from: form.from,
      to: form.to,
      stage: 1,
      status: 'Contract requested',
    }
    setShipments((prev) => [shipment, ...prev])
    // Unique contract number, linked to this shipment so a broker decision can move it.
    let contractId
    do {
      contractId = 'C-' + Math.floor(200 + Math.random() * 700)
    } while (contracts.some((c) => c.id === contractId))
    setContracts((prev) => [
      { id: contractId, shipmentId: id, shipmentName: form.name, officeId: form.officeId, kind: form.kind, status: 'Pending' },
      ...prev,
    ])
    return id
  }

  function updateContract(id, status) {
    setContracts((prev) => prev.map((c) => (c.id === id ? { ...c, status } : c)))
    // A broker decision must move the linked shipment, not just the contract row:
    // Approve a stage-1 shipment -> stage 2 "Contract approved"; refuse -> keep it
    // at stage 1 but mark it refused, so the client sees it in their dashboard.
    // Shipments already past stage 1 (e.g. demo SL-2042 at stage 5) are left alone.
    const contract = contracts.find((c) => c.id === id)
    if (contract?.shipmentId) {
      setShipments((prev) =>
        prev.map((s) => {
          if (s.id !== contract.shipmentId || s.stage !== 1) return s
          if (status === 'Approved') return { ...s, stage: 2, status: 'Contract approved' }
          if (status === 'Refused') return { ...s, status: 'Contract refused' }
          return s
        }),
      )
    }
  }

  function acceptQuote(quote) {
    setSelectedQuote(quote)
  }

  function pay(method) {
    const q = selectedQuote || QUOTES[0]
    setPaid({ quote: q, method, at: new Date().toLocaleString() })
    return q
  }

  // After a successful payment, let the user pay for another quote instead of
  // being stuck on the success screen forever (paid stayed set globally).
  function resetPayment() {
    setPaid(null)
    setSelectedQuote(null)
  }

  const value = useMemo(
    () => ({
      lang,
      setLang,
      tr: (key) => t(lang, key),
      role,
      setRole,
      loggedIn,
      setLoggedIn,
      shipments,
      addShipment,
      contracts,
      updateContract,
      selectedQuote,
      acceptQuote,
      paid,
      pay,
      resetPayment,
    }),
    [lang, role, loggedIn, shipments, contracts, selectedQuote, paid],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
