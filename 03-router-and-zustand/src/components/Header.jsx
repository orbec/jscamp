import { NavLink } from 'react-router'

import useAuthStore from '../store/authState'
import { useFavStore } from '../store/favStore'
function Header () {
  const { favoritesCount, clearFavStore } = useFavStore()
  const { isLoggedIn, logIn, logOut } = useAuthStore()

  const favNumber = favoritesCount()

  const handleLogOut = () => {
    clearFavStore()
    logOut()
  }
  return (
    <>
      <header>
        <NavLink to='/'>
          <h1 style={{ textDecoration: 'none', color: 'white' }}>
            <svg
              fill='none'
              stroke='currentColor'
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth='2'
              viewBox='0 0 24 24'
              xmlns='http://www.w3.org/2000/svg'
            >
              <polyline points='16 18 22 12 16 6'></polyline>
              <polyline points='8 6 2 12 8 18'></polyline>
            </svg>
            DevJobs
          </h1>
        </NavLink>
        <nav>
          <NavLink
            to='/search'
            className={({ isActive }) =>
              isActive ? 'header-nav-link navLinkActive' : 'header-nav-link'
            }
          >
            Buscar Empleos
          </NavLink>
          {isLoggedIn && (
            <NavLink
              className={({ isActive }) =>
                isActive ? 'header-nav-link navLinkActive' : 'header-nav-link'
              }
              to='/profile'
            >
              Favoritos (🖤 {favNumber})
            </NavLink>
          )}
        </nav>
        {isLoggedIn ? (
          <button onClick={handleLogOut}>Cerrar Sesion</button>
        ) : (
          <button onClick={logIn}>Iniciar Sesion</button>
        )}
      </header>
    </>
  )
}

export default Header
