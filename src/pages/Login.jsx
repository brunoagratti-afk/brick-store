import { useState } from 'react'
import {
  Link,
  Navigate,
  useNavigate,
  useLocation
} from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import './Auth.css'

function Login() {
  const { login, user, loading } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const destination = location.state?.from === '/checkout'
    ? '/checkout'
    : '/'

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setSubmitting(true)

    try {
      await login(email.trim(), password)
      navigate(destination, { replace: true })
    } catch (error) {
      switch (error.code) {
        case 'auth/invalid-credential':
        case 'auth/user-not-found':
        case 'auth/wrong-password':
          setError('El correo electrónico o la contraseña son incorrectos.')
          break
        case 'auth/invalid-email':
          setError('Ingresá un correo electrónico válido.')
          break
        case 'auth/user-disabled':
          setError('Esta cuenta se encuentra deshabilitada.')
          break
        case 'auth/too-many-requests':
          setError('Demasiados intentos. Intentá más tarde.')
          break
        case 'auth/network-request-failed':
          setError('Error de conexión. Intentá nuevamente.')
          break
        default:
          setError('No pudimos iniciar sesión. Intentá nuevamente.')
      }
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <section className="page-container">
        <p>Comprobando sesión...</p>
      </section>
    )
  }

  if (user) {
    return <Navigate to={destination} replace />
  }

  return (
    <section className="auth-page">
      <div className="auth-card">

        <div className="auth-brand">
          BRICK STORE
        </div>

        <div className="auth-header">
          <h1>Iniciar sesión</h1>
          <p>
            ¡Bienvenido de vuelta!
            Continuá construyendo tu mundo.
          </p>
        </div>

        <form
          className="auth-form"
          onSubmit={handleSubmit}
        >
          <div className="auth-field">
            <label htmlFor="login-email">
              Correo electrónico
            </label>

            <input
              id="login-email"
              type="email"
              placeholder="tu@email.com"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="login-password">
              Contraseña
            </label>

            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Ingresá tu contraseña"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>

          <label className="auth-checkbox">
            <input
              type="checkbox"
              checked={showPassword}
              onChange={(event) => setShowPassword(event.target.checked)}
            />
            Mostrar contraseña
          </label>

          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="auth-submit"
            disabled={submitting}
          >
            {submitting
              ? 'Iniciando sesión...'
              : 'Ingresar'}
          </button>
        </form>

        <div className="auth-footer">
          <p>¿Todavía no tenés una cuenta?</p>

          <Link
            to="/register"
            state={{ from: destination }}
          >
            Registrate
          </Link>
        </div>

        <Link to="/" className="auth-back">
          ← Volver a la tienda
        </Link>

      </div>
    </section>
  )
}

export default Login