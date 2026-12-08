import { Link } from 'react-router-dom'

function Login() {
  return (
    <section className="page-container">
      <h1>Iniciar sesión</h1>

      <p>Accedé a tu cuenta de Brick Store.</p>

      <Link to="/register" className="page-button">
        Crear una cuenta
      </Link>
    </section>
  )
}

export default Login