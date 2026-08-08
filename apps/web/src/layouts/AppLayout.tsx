import {
  NavLink,
  Outlet,
  useNavigate,
} from 'react-router-dom'

import {
  useAuthStore,
  disconnectRealtime,
} from '@social-network/core'

export default function AppLayout() {
  const navigate = useNavigate()

  const session =
    useAuthStore(
      (state) => state.session,
    )

  const clearSession =
    useAuthStore(
      (state) => state.clearSession,
    )

  const handleLogout = async () => {
  await disconnectRealtime()

  localStorage.removeItem('token')
  localStorage.removeItem('session')

  clearSession()

  navigate('/login', {
    replace: true,
  })
}

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-header__content">
          <div className="app-brand">
            Red Social
          </div>

          <nav className="app-nav">
            <NavLink
              to="/posts"
              className={({ isActive }) =>
                isActive
                  ? 'app-nav__link app-nav__link--active'
                  : 'app-nav__link'
              }
            >
              Publicaciones
            </NavLink>

            <NavLink
              to="/profile"
              className={({ isActive }) =>
                isActive
                  ? 'app-nav__link app-nav__link--active'
                  : 'app-nav__link'
              }
            >
              Mi perfil
            </NavLink>
          </nav>

          <div className="app-user">
            {session && (
              <span className="app-user__email">
                {session.email}
              </span>
            )}

            <button
              type="button"
              className="button button--secondary"
              onClick={handleLogout}
            >
              Cerrar sesión
            </button>
          </div>
        </div>
      </header>

      <Outlet />
    </div>
  )
}