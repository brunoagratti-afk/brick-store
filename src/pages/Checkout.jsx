import { Link } from 'react-router-dom'

function Checkout() {
  return (
    <section className="page-container">
      <h1>Finalizar compra</h1>

      <p>Agregá productos al carrito para continuar.</p>

      <Link to="/cart" className="page-button">
        Volver al carrito
      </Link>
    </section>
  )
}

export default Checkout