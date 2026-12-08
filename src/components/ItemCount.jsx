import { useState } from 'react'
import './ItemCount.css'

function ItemCount({ stock, price, onAdd }) {
  const [quantity, setQuantity] = useState(stock > 0 ? 1 : 0)

  function increment() {
    setQuantity((prev) => Math.min(prev + 1, stock))
  }

  function decrement() {
    setQuantity((prev) => Math.max(prev - 1, 1))
  }

  if (stock <= 0) {
    return (
      <div className="item-count">
        <button
          type="button"
          className="add-to-cart-button"
          disabled
        >
          Producto agotado
        </button>
      </div>
    )
  }

  return (
    <div className="item-count">
      <span className="quantity-label">Cantidad</span>

      <div className="quantity-selector">
        <button
          type="button"
          className="quantity-button"
          onClick={decrement}
          disabled={quantity <= 1}
          aria-label="Disminuir cantidad"
        >
          −
        </button>

        <span className="quantity-value" aria-live="polite">
          {quantity}
        </span>

        <button
          type="button"
          className="quantity-button"
          onClick={increment}
          disabled={quantity >= stock}
          aria-label="Aumentar cantidad"
        >
          +
        </button>
      </div>

      <div className="quantity-subtotal">
        <span>Subtotal</span>

        <strong>
          $ {(quantity * price).toLocaleString('es-UY')}
        </strong>
      </div>

      <button
        type="button"
        className="add-to-cart-button"
        onClick={() => onAdd(quantity)}
        disabled={quantity < 1 || quantity > stock}
      >
        Agregar al carrito
      </button>
    </div>
  )
}

export default ItemCount