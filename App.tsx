import { BrowserRouter, Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import { LoginPage } from './features/auth'
import { TokenMobileManagerPage } from './features/token-mobile'

function LoginRoute() {
  const navigate = useNavigate()

  return (
    <LoginPage onLoginSuccess={() => navigate('/token-mobile')} />
  )
}

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginRoute />} />
        <Route path="/login" element={<LoginRoute />} />
        <Route path="/token-mobile" element={<TokenMobileManagerPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
