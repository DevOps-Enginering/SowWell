import { Navigate, useLocation } from 'react-router'
import { useAuth } from '../auth/useAuth'
import { FullPageLoader } from './FullPageLoader'

export function ProtectedRoute({ children }) {
  const { status } = useAuth()
  const location = useLocation()

  if (status === 'loading') {
    return <FullPageLoader />
  }

  if (status !== 'authenticated') {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  return children
}
