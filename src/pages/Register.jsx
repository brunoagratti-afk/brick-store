import { useState } from 'react'
import { Link, Navigate, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import './Auth.css'

function Register() {
  const { register, user, loading } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const destination = location.state?.from === '/checkout'
    ? '/checkout'
    : '/'

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.')
      return
    }

    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden.')
      return
    }

    setSubmitting(true)

    try {
      await register(email.trim(), password)
      navigate(destination, { replace: true })
    } catch (error) {
      switch (error.code) {
        case 'auth/email-already-in-use':
          setError('Ya existe una cuenta con este correo electrónico.')
          break
        case 'auth/invalid-email':
          setError('Ingresá un correo electrónico válido.')
          break
        case 'auth/weak-password':
          setError('La contraseña no es lo suficientemente segura.')
          break
        case 'auth/network-request-failed':
          setError('Error de conexión. Intentá nuevamente.')
          break
        case 'auth/too-many-requests':
          setError('Demasiados intentos. Intentá más tarde.')
          break
        default:
          setError('No pudimos crear tu cuenta. Intentá nuevamente.')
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
          <h1>Crear cuenta</h1>
          <p>Empezá tu próxima aventura con Brick Store.</p>
        </div>

        <form
          className="auth-form"
          onSubmit={handleSubmit}
        >
          <div className="auth-field">
            <label htmlFor="register-email">
              Correo electrónico
            </label>

            <input
              id="register-email"
              type="email"
              placeholder="tu@email.com"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="register-password">
              Contraseña
            </label>

            <input
              id="register-password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Mínimo 6 caracteres"
              autoComplete="new-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              minLength={6}
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="confirm-password">
              Confirmar contraseña
            </label>

            <input
              id="confirm-password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Repetí tu contraseña"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              required
            />
          </div>

          <label className="auth-checkbox">
            <input
              type="checkbox"
              checked={showPassword}
              onChange={(event) => setShowPassword(event.target.checked)}
            />
            Mostrar contraseñas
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
              ? 'Creando cuenta...'
              : 'Crear cuenta'}
          </button>
        </form>

        <div className="auth-footer">
          <p>¿Ya tenés una cuenta?</p>

          <Link
            to="/login"
            state={{ from: destination }}
          >
            Iniciar sesión
          </Link>
        </div>

        <Link to="/" className="auth-back">
          ← Volver a la tienda
        </Link>

      </div>
    </section>
  )
}

export default Register