import { Link } from 'react-router-dom'

function Cart() {
  return (
    <section className="page-container">
      <h1>Mi carrito</h1>

      <p>Tu carrito está vacío.</p>

      <Link to="/" className="page-button">
        Explorar productos
      </Link>
    </section>
  )
}

export default Cart