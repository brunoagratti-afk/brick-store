import { useState } from 'react'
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
  const [message, setMessage] = useState('')

  function handleAdd(quantity) {
    setMessage(
      `Seleccionaste ${quantity} unidad(es). El carrito estará disponible próximamente.`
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

        <ItemCount
          key={product.id}
          stock={product.stock}
          price={product.price}
          onAdd={handleAdd}
        />

        {message && (
          <p className="detail-message" role="status">
            {message}
          </p>
        )}
      </div>
    </article>
  )
}

export default ItemDetail