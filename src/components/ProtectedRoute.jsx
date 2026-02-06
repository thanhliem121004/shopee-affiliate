import { Navigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import LoadingSpinner from './LoadingSpinner'

const ProtectedRoute = ({ children }) => {
  const { currentUser, loading } = useAuth()

  if (loading) return <LoadingSpinner />
  
  return currentUser ? children : <Navigate to="/admin/login" />
}

export default ProtectedRoute
