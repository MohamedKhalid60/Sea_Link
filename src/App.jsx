import { Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import { useApp } from './store.jsx'
import Home from './pages/Home.jsx'
import Offices from './pages/Offices.jsx'
import Tracking from './pages/Tracking.jsx'
import NewShipment from './pages/NewShipment.jsx'
import Documents from './pages/Documents.jsx'
import Quotes from './pages/Quotes.jsx'
import Payments from './pages/Payments.jsx'
import DashboardClient from './pages/DashboardClient.jsx'
import DashboardBroker from './pages/DashboardBroker.jsx'
import DashboardAgency from './pages/DashboardAgency.jsx'
import DashboardPort from './pages/DashboardPort.jsx'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import ForgotPassword from './pages/ForgotPassword.jsx'
import Ports from './pages/Ports.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'

function DashboardRouter() {
  const { role } = useApp()
  if (role === 'broker') return <DashboardBroker />
  if (role === 'agency') return <DashboardAgency />
  if (role === 'port') return <DashboardPort />
  return <DashboardClient />
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/offices" element={<Offices />} />
          <Route path="/tracking" element={<Tracking />} />
          <Route path="/new-shipment" element={<NewShipment />} />
          <Route path="/documents" element={<Documents />} />
          <Route path="/quotes" element={<Quotes />} />
          <Route path="/payments" element={<Payments />} />
          <Route path="/dashboard" element={<DashboardRouter />} />
          <Route path="/dashboard/client" element={<DashboardClient />} />
          <Route path="/dashboard/broker" element={<DashboardBroker />} />
          <Route path="/dashboard/agency" element={<DashboardAgency />} />
          <Route path="/dashboard/port" element={<DashboardPort />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/ports" element={<Ports />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
