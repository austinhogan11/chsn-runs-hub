import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import AddRun from './pages/AddRun'
import { AuthProvider, useAuth } from './auth/AuthProvider'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

function Protected({ children }: { children: JSX.Element }) {
  const { user, loading } = useAuth()
  if (loading) return <div className="min-h-screen flex items-center justify-center text-gray-600">Loading…</div>
  return user ? children : <Navigate to="/login" replace />
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/add" element={<Protected><AddRun /></Protected>} />
          <Route path="/dashboard" element={<Protected><Dashboard /></Protected>} />
          <Route path="/" element={<Navigate to="/add" replace />} />
          <Route path="*" element={<Navigate to="/add" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
