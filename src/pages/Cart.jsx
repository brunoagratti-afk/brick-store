import { Link } from 'react-router-dom'
import { useCart } from '../context/useCart'
import './Cart.css'

function Cart() {
  const {
    cart,
    removeItem,
    clear,
    totalItems,
    totalPrice
  } = useCart()

  function formatPrice(price) {
    return `$ ${price.toLocaleString('es-UY')}`
  }

  if (cart.length === 0) {
    return (
      <section className="page-container">
        <div className="empty-cart-icon">🛒</div>

        <h1>Tu carrito está vacío</h1>

        <p>
          ¡Todavía hay muchas aventuras por construir!
          Descubrí nuestros sets y encontrá tu favorito.
        </p>

        <Link to="/" className="page-button">
          Explorar productos
        </Link>
      </section>
    )
  }

  return (
    <section className="cart-page">
      <div className="cart-heading">
        <h1>Mi carrito</h1>
        <p>{totalItems} unidad(es) en tu carrito</p>
      </div>

      <div className="cart-layout">
        <div className="cart-products">
          {cart.map((product) => (
            <article
              key={product.id}
              className="cart-product"
            >
              <Link to={`/item/${product.id}`}>
                <img
                  src={product.img}
                  alt={product.name}
                  className="cart-product-image"
                />
              </Link>

              <div className="cart-product-info">
                <Link
                  to={`/item/${product.id}`}
                  className="cart-product-name"
                >
                  {product.name}
                </Link>

                <span className="cart-product-code">
                  Set LEGO #{product.id}
                </span>

                <p>
                  Precio unitario: {formatPrice(product.price)}
                </p>

                <p>Cantidad: {product.quantity}</p>
              </div>

              <div className="cart-product-total">
                <strong>
                  {formatPrice(
                    product.price * product.quantity
                  )}
                </strong>

                <button
                  type="button"
                  className="remove-product-button"
                  onClick={() => removeItem(product.id)}
                >
                  Eliminar
                </button>
              </div>
            </article>
          ))}

          <div className="cart-actions">
            <Link to="/" className="cart-continue">
              ← Seguir comprando
            </Link>

            <button
              type="button"
              className="clear-cart-button"
              onClick={clear}
            >
              Vaciar carrito
            </button>
          </div>
        </div>

        <aside className="cart-summary">
          <h2>Resumen de compra</h2>

          <div className="cart-summary-row">
            <span>Productos diferentes</span>
            <strong>{cart.length}</strong>
          </div>

          <div className="cart-summary-row">
            <span>Total de unidades</span>
            <strong>{totalItems}</strong>
          </div>

          <div className="cart-summary-row">
            <span>Subtotal</span>
            <strong>{formatPrice(totalPrice)}</strong>
          </div>

          <div className="cart-summary-total">
            <span>Total</span>
            <strong>{formatPrice(totalPrice)}</strong>
          </div>

          <Link
            to="/checkout"
            className="checkout-button"
          >
            Finalizar compra
          </Link>

          <p className="cart-summary-note">
            Todos los precios están expresados en pesos uruguayos.
          </p>
        </aside>
      </div>
    </section>
  )
}

export default Cart