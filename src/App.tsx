import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import AddRun from './pages/AddRun'
import Logs from './pages/Logs'
import Calculator from './pages/Calculator'
import { AuthProvider, useAuth } from './auth/AuthProvider'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { NavProvider } from './nav/NavContext'
import NavPill from './components/NavPill'

function Protected({ children }: { children: JSX.Element }) {
  const { user, loading } = useAuth()
  if (loading) return <div className="min-h-screen flex items-center justify-center text-gray-600">Loading…</div>
  return user ? children : <Navigate to="/login" replace />
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <NavProvider>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/add" element={<Protected><AddRun /></Protected>} />
            <Route path="/dashboard" element={<Protected><Dashboard /></Protected>} />
            <Route path="/logs" element={<Protected><Logs /></Protected>} />
            <Route path="/calc" element={<Protected><Calculator /></Protected>} />
            <Route path="/" element={<Navigate to="/add" replace />} />
            <Route path="*" element={<Navigate to="/add" replace />} />
          </Routes>
          <NavPill />
        </NavProvider>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
