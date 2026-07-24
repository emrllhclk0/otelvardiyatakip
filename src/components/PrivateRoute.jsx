import { Navigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'

export default function PrivateRoute({ children }) {
  const { currentUser } = useAppContext()

  if (!currentUser) {
    return <Navigate to="/login" replace />
  }

  return children
}
