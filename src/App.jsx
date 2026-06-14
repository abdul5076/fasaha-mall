import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom'
import BuyerApp from './pages/BuyerApp.jsx'
import SellerDashboard from './pages/SellerDashboard.jsx'

function Switcher() {
  const location = useLocation()
  const isSeller = location.pathname.startsWith('/seller')

  return (
    <Link
      to={isSeller ? '/' : '/seller'}
      style={{
        position: 'fixed',
        bottom: 16,
        right: 16,
        zIndex: 999,
        background: '#1a1a2e',
        color: '#f5a623',
        border: '2px solid #f5a623',
        borderRadius: 24,
        padding: '10px 18px',
        fontWeight: 700,
        fontSize: 13,
        textDecoration: 'none',
        boxShadow: '0 4px 16px rgba(0,0,0,0.25)',
        display: 'flex',
        alignItems: 'center',
        gap: 6,
      }}
    >
      {isSeller ? '🛍️ Switch to Shop' : '🏪 Seller Hub'}
    </Link>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<BuyerApp />} />
        <Route path="/seller" element={<SellerDashboard />} />
      </Routes>
      <Switcher />
    </BrowserRouter>
  )
}
