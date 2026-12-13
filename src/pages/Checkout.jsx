import { useState, useRef } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import { useCart } from '../context/useCart'
import { createOrder } from '../services/orderService'
import './Checkout.css'
import './OrderSuccess.css'

function Checkout() {
  const { user, loading } = useAuth()
  const { cart, totalItems, totalPrice, clear } = useCart()

  const [buyer, setBuyer] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    address: '',
    city: '',
    notes: ''
  })

  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [completedOrder, setCompletedOrder] = useState(null)

  const submittingRef = useRef(false)

  function handleChange(event) {
    const { name, value } = event.target

    setBuyer((previous) => ({
      ...previous,
      [name]: value
    }))

    setError('')
  }

  function formatPrice(price) {
    return `$ ${price.toLocaleString('es-UY')}`
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (submittingRef.current) return

    setError('')

    if (!user || cart.length === 0) {
      setError('No es posible finalizar esta compra.')
      return
    }

    if (
      !buyer.firstName.trim() ||
      !buyer.lastName.trim() ||
      !buyer.phone.trim() ||
      !buyer.address.trim() ||
      !buyer.city.trim()
    ) {
      setError('Completá todos los campos obligatorios.')
      return
    }

    const phoneDigits = buyer.phone.replace(/\D/g, '')

    if (
      !/^\+?[\d\s()-]+$/.test(buyer.phone.trim()) ||
      phoneDigits.length < 8 ||
      phoneDigits.length > 15
    ) {
      setError('Ingresá un número de teléfono válido.')
      return
    }

    submittingRef.current = true
    setSubmitting(true)

    try {
      const orderId = await createOrder(user, buyer, cart)

      setCompletedOrder({
        id: orderId,
        email: user.email,
        firstName: buyer.firstName.trim(),
        total: totalPrice,
        units: totalItems
      })

      clear()
    } catch (error) {
      if (error.code === 'permission-denied') {
        setError(
          'No tenés permisos para registrar esta compra.'
        )
      } else if (error.code === 'unavailable') {
        setError(
          'No pudimos conectar con Firebase. Intentá nuevamente.'
        )
      } else if (error.code) {
        setError(
          'No pudimos registrar tu compra. Intentá nuevamente.'
        )
      } else {
        setError(
          error.message ||
          'Ocurrió un error al registrar tu compra.'
        )
      }
    } finally {
      submittingRef.current = false
      setSubmitting(false)
    }
  }

  if (completedOrder) {
    return (
      <section className="order-success-page">

        <div className="order-success-card">

          <div className="order-success-icon">
            ✓
          </div>

          <span className="order-success-label">
            COMPRA CONFIRMADA
          </span>

          <h1>
            ¡Gracias por tu compra, {completedOrder.firstName}!
          </h1>

          <p className="order-success-description">
            Tu pedido fue registrado correctamente.
            Una nueva aventura está por comenzar.
          </p>

          <div className="order-id-box">
            <span>Número de pedido</span>
            <strong>{completedOrder.id}</strong>
          </div>

          <div className="order-success-details">

            <div>
              <span>Correo electrónico</span>
              <strong>{completedOrder.email}</strong>
            </div>

            <div>
              <span>Total de unidades</span>
              <strong>{completedOrder.units}</strong>
            </div>

            <div>
              <span>Estado del pedido</span>
              <strong>Pendiente</strong>
            </div>

            <div className="order-success-total">
              <span>Total de la compra</span>
              <strong>
                {formatPrice(completedOrder.total)}
              </strong>
            </div>

          </div>

          <Link to="/" className="order-home-button">
            Volver a la tienda
          </Link>

          <p className="checkout-disclaimer">
            Proyecto académico. No se realizó ningún cobro real.
          </p>

        </div>

      </section>
    )
  }

  if (loading) {
    return (
      <section className="page-container">
        <p>Comprobando sesión...</p>
      </section>
    )
  }

  if (cart.length === 0 && !submitting) {
    return <Navigate to="/cart" replace />
  }

  if (!user && !submitting) {
    return (
      <Navigate
        to="/login"
        state={{ from: '/checkout' }}
        replace
      />
    )
  }

  return (
    <section className="checkout-page">

      <Link to="/cart" className="checkout-back">
        ← Volver al carrito
      </Link>

      <div className="checkout-heading">
        <h1>Finalizar compra</h1>
        <p>Estás a un paso de tu próxima construcción.</p>
      </div>

      <div className="checkout-layout">

        <div className="checkout-form-card">

          <h2>Datos de entrega</h2>

          <p className="checkout-form-description">
            Completá tus datos para recibir tu pedido.
          </p>

          <form
            className="checkout-form"
            onSubmit={handleSubmit}
          >

            <div className="checkout-field">
              <label htmlFor="buyer-email">
                Correo electrónico
              </label>

              <input
                id="buyer-email"
                type="email"
                value={user?.email || ''}
                readOnly
                className="checkout-readonly"
              />
            </div>

            <div className="checkout-field-row">

              <div className="checkout-field">
                <label htmlFor="firstName">
                  Nombre *
                </label>

                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  placeholder="Tu nombre"
                  autoComplete="given-name"
                  value={buyer.firstName}
                  onChange={handleChange}
                  disabled={submitting}
                  required
                />
              </div>

              <div className="checkout-field">
                <label htmlFor="lastName">
                  Apellido *
                </label>

                <input
                  id="lastName"
                  name="lastName"
                  type="text"
                  placeholder="Tu apellido"
                  autoComplete="family-name"
                  value={buyer.lastName}
                  onChange={handleChange}
                  disabled={submitting}
                  required
                />
              </div>

            </div>

            <div className="checkout-field">
              <label htmlFor="phone">
                Teléfono *
              </label>

              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="099 123 456"
                autoComplete="tel"
                value={buyer.phone}
                onChange={handleChange}
                disabled={submitting}
                required
              />
            </div>

            <div className="checkout-field">
              <label htmlFor="address">
                Dirección *
              </label>

              <input
                id="address"
                name="address"
                type="text"
                placeholder="Calle, número y apartamento"
                autoComplete="street-address"
                value={buyer.address}
                onChange={handleChange}
                disabled={submitting}
                required
              />
            </div>

            <div className="checkout-field">
              <label htmlFor="city">
                Ciudad *
              </label>

              <input
                id="city"
                name="city"
                type="text"
                placeholder="Ej.: Montevideo"
                autoComplete="address-level2"
                value={buyer.city}
                onChange={handleChange}
                disabled={submitting}
                required
              />
            </div>

            <div className="checkout-field">
              <label htmlFor="notes">
                Información adicional (opcional)
              </label>

              <textarea
                id="notes"
                name="notes"
                rows={4}
                placeholder="Indicaciones adicionales para la entrega"
                value={buyer.notes}
                onChange={handleChange}
                disabled={submitting}
              />
            </div>

            <p className="checkout-required">
              * Campos obligatorios
            </p>

            {error && (
              <p className="checkout-error" role="alert">
                {error}
              </p>
            )}

            {submitting && (
              <p className="checkout-message" role="status">
                Estamos registrando tu pedido.
                No cierres ni actualices esta página.
              </p>
            )}

            <button
              type="submit"
              className="checkout-submit"
              disabled={submitting}
            >
              {submitting
                ? 'Registrando compra...'
                : 'Confirmar compra'}
            </button>

            <p className="checkout-disclaimer">
              Proyecto académico. No se realizará
              ningún cobro real.
            </p>

          </form>

        </div>

        <aside className="checkout-summary">

          <h2>Resumen de tu pedido</h2>

          <div className="checkout-products">

            {cart.map((product) => (
              <article
                className="checkout-product"
                key={product.id}
              >

                <img
                  src={product.img}
                  alt={product.name}
                />

                <div className="checkout-product-info">
                  <h3>{product.name}</h3>
                  <p>Cantidad: {product.quantity}</p>
                </div>

                <strong>
                  {formatPrice(
                    product.price * product.quantity
                  )}
                </strong>

              </article>
            ))}

          </div>

          <div className="checkout-summary-row">
            <span>Total de unidades</span>
            <strong>{totalItems}</strong>
          </div>

          <div className="checkout-summary-row">
            <span>Subtotal</span>
            <strong>{formatPrice(totalPrice)}</strong>
          </div>

          <div className="checkout-total">
            <span>Total</span>
            <strong>{formatPrice(totalPrice)}</strong>
          </div>

          <p className="checkout-currency">
            Precios expresados en pesos uruguayos.
          </p>

        </aside>

      </div>

    </section>
  )
}

export default Checkout