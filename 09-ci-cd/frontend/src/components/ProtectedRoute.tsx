import useAuthStore from '../store/authState'
import { Navigate } from 'react-router'
import type { ProtectedRouteProps } from '../types'

function ProtectedRoute ({
  children,
  redirectTo = '/login'
}: ProtectedRouteProps) {
  const { isLoggedIn } = useAuthStore()

  if (!isLoggedIn) {
    return <Navigate to={redirectTo} replace />
  }
  return children
}

export default ProtectedRoute
