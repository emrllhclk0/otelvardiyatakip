import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import PrivateRoute from './components/PrivateRoute'
import Login from './pages/Login'
import Odalar from './pages/Odalar'
import Rezervasyon from './pages/Rezervasyon'
import Kasa from './pages/Kasa'
import NobetDevir from './pages/NobetDevir'

export default function App() {
  return (
    <Routes>
      {/* Public route */}
      <Route path="/login" element={<Login />} />

      {/* Protected routes */}
      <Route
        element={
          <PrivateRoute>
            <Layout />
          </PrivateRoute>
        }
      >
        <Route path="/odalar" element={<Odalar />} />
        <Route path="/rezervasyon" element={<Rezervasyon />} />
        <Route path="/kasa" element={<Kasa />} />
        <Route path="/nobet-devir" element={<NobetDevir />} />
        <Route path="*" element={<Navigate to="/odalar" replace />} />
      </Route>
    </Routes>
  )
}
