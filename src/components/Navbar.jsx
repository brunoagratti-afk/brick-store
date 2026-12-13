import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import CartWidget from './CartWidget'
import './Navbar.css'

const categories = [
  { id: 'star-wars', name: 'Star Wars' },
  { id: 'ninjago', name: 'Ninjago' },
  { id: 'technic', name: 'Technic' },
  { id: 'marvel', name: 'Marvel' },
  { id: 'city', name: 'City' }
]

function Navbar() {
  const { user, loading, logout } = useAuth()
  const [logoutError, setLogoutError] = useState('')
  const [loggingOut, setLoggingOut] = useState(false)

  async function handleLogout() {
    setLogoutError('')
    setLoggingOut(true)

    try {
      await logout()
    } catch {
      setLogoutError(
        'No pudimos cerrar la sesión. Intentá nuevamente.'
      )
    } finally {
      setLoggingOut(false)
    }
  }

  return (
    <header>
      <div className="announcement-bar">
        TU PRÓXIMA GRAN CONSTRUCCIÓN EMPIEZA ACÁ
      </div>

      <div className="navbar">
        <div className="navbar-content">

          <Link to="/" className="navbar-brand">
            <div className="brand-icon">
              <span></span>
              <span></span>
              <span></span>
            </div>

            <div className="brand-text">
              <strong>BRICK STORE</strong>
              <small>CONSTRUÍ TU MUNDO</small>
            </div>
          </Link>

          <div className="navbar-actions">

            {loading ? (
              <span className="navbar-auth-loading">
                Comprobando sesión...
              </span>
            ) : user ? (
              <div className="navbar-user">

                <div className="navbar-user-info">
                  <span>Mi cuenta</span>
                  <strong>{user.email}</strong>
                </div>

                <button
                  type="button"
                  className="navbar-logout"
                  onClick={handleLogout}
                  disabled={loggingOut}
                >
                  {loggingOut
                    ? 'Cerrando sesión...'
                    : 'Cerrar sesión'}
                </button>

              </div>
            ) : (
              <div className="navbar-auth">

                <Link
                  to="/login"
                  className="navbar-login"
                >
                  Ingresar
                </Link>

                <Link
                  to="/register"
                  className="navbar-register"
                >
                  Registrarse
                </Link>

              </div>
            )}

            <Link
              to="/cart"
              aria-label="Ver carrito"
              className="navbar-cart"
            >
              <CartWidget />
            </Link>

          </div>
        </div>

        {logoutError && (
          <p className="navbar-error" role="alert">
            {logoutError}
          </p>
        )}

      </div>

      <nav
        className="category-nav"
        aria-label="Categorías de productos"
      >
        <div className="category-nav-content">
          {categories.map((category) => (
            <NavLink
              key={category.id}
              to={`/category/${category.id}`}
              className={({ isActive }) =>
                `category-link${isActive ? ' active' : ''}`
              }
            >
              {category.name}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  )
}

export default Navbar