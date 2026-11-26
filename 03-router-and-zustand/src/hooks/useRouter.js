import { useNavigate, useLocation } from 'react-router'

function useRouter () {
  const navigate = useNavigate()
  const location = useLocation()

  const currentPath = location.pathname

  const navigateTo = path => {
    navigate(path)
  }

  return {
    navigateTo,
    currentPath
  }
}

export default useRouter
