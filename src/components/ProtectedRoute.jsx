import { Navigate, useLocation } from 'react-router-dom'
import { hasSavedSession } from '../authStorage.js'

function ProtectedRoute({ children }) {
  const location = useLocation()

  if (!hasSavedSession()) {
    return <Navigate to="/login" replace state={{ from: location.pathname + location.search + location.hash }} />
  }

  return children
}

export default ProtectedRoute
