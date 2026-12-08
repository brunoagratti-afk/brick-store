import { Link } from 'react-router-dom'

function Register() {
  return (
    <section className="page-container">
      <h1>Crear cuenta</h1>

      <p>Formá parte de la comunidad de Brick Store.</p>

      <Link to="/login" className="page-button">
        Ya tengo una cuenta
      </Link>
    </section>
  )
}

export default Register