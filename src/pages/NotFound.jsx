import { Link } from 'react-router-dom'
import './NotFound.css'

function NotFound() {
  return (
    <section className="not-found">
      <span className="not-found-code">404</span>

      <h1>¡Nos falta una pieza!</h1>

      <p>
        La página que estás buscando no existe
        o fue movida a otra ubicación.
      </p>

      <Link to="/" className="page-button">
        Volver a Brick Store
      </Link>
    </section>
  )
}

export default NotFound