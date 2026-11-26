import { useNavigate, useLocation } from 'react-router'
import type { Path } from '../types'

function useRouter () {
  const navigate = useNavigate()
  const location = useLocation()

  const currentPath = location.pathname

  const navigateTo = (path: Path) => {
    navigate(path)
  }

  return {
    navigateTo,
    currentPath
  }
}

export default useRouter
