import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/useCart'
import ItemCount from './ItemCount'
import './ItemDetail.css'

const categoryNames = {
  'star-wars': 'Star Wars',
  ninjago: 'Ninjago',
  technic: 'Technic',
  marvel: 'Marvel',
  city: 'City'
}

function ItemDetail({ product }) {
  const { addItem, getItemQuantity } = useCart()
  const [message, setMessage] = useState('')

  const quantityInCart = getItemQuantity(product.id)

  const availableStock = Math.max(
    0,
    product.stock - quantityInCart
  )

  function handleAdd(quantity) {
    if (
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      quantity > availableStock
    ) {
      return
    }

    addItem(product, quantity)

    setMessage(
      `Agregaste ${quantity} unidad(es) al carrito correctamente.`
    )
  }

  return (
    <article className="item-detail">
      <div className="detail-image-container">
        <img
          src={product.img}
          alt={product.name}
          className="detail-image"
        />
      </div>

      <div className="detail-info">
        <span className="detail-category">
          LEGO {categoryNames[product.category]}
        </span>

        <h1 className="detail-title">
          {product.name}
        </h1>

        <span className="detail-code">
          Set LEGO #{product.id}
        </span>

        <p className="detail-price">
          $ {product.price.toLocaleString('es-UY')}
        </p>

        <p
          className={`detail-stock ${
            product.stock > 0
              ? 'available'
              : 'unavailable'
          }`}
        >
          {product.stock > 0
            ? `${product.stock} unidades disponibles`
            : 'Producto agotado'}
        </p>

        <div className="detail-description">
          <h2>Descripción del producto</h2>
          <p>{product.description}</p>
        </div>

        <div className="detail-specifications">
          <h2>Características</h2>

          <dl>
            <div>
              <dt>Marca</dt>
              <dd>LEGO</dd>
            </div>

            <div>
              <dt>Número de set</dt>
              <dd>{product.id}</dd>
            </div>

            <div>
              <dt>Categoría</dt>
              <dd>{categoryNames[product.category]}</dd>
            </div>

            <div>
              <dt>Stock disponible</dt>
              <dd>{product.stock} unidades</dd>
            </div>
          </dl>
        </div>

        {quantityInCart > 0 && (
          <div className="cart-stock-info">
            Ya tenés {quantityInCart} unidad(es) de
            este producto en tu carrito.
          </div>
        )}

        {availableStock > 0 ? (
          <ItemCount
            key={`${product.id}-${availableStock}`}
            stock={availableStock}
            price={product.price}
            onAdd={handleAdd}
          />
        ) : (
          <button
            type="button"
            className="add-to-cart-button"
            disabled
          >
            {product.stock === 0
              ? 'Producto agotado'
              : 'Alcanzaste el stock disponible'}
          </button>
        )}

        {message && (
          <p className="detail-message" role="status">
            {message}
          </p>
        )}

        {quantityInCart > 0 && (
          <div className="detail-actions">
            <Link to="/cart" className="view-cart-button">
              Ver mi carrito
            </Link>

            <Link to="/" className="continue-shopping">
              Seguir comprando
            </Link>
          </div>
        )}
      </div>
    </article>
  )
}

export default ItemDetail