import { Link } from 'react-router-dom'
import './Item.css'

const categoryNames = {
  'star-wars': 'Star Wars',
  ninjago: 'Ninjago',
  technic: 'Technic',
  marvel: 'Marvel',
  city: 'City'
}

function Item({ product }) {
  return (
    <article className="product-card">
      <div className="product-image-container">
        <span className="product-category">
          {categoryNames[product.category]}
        </span>

        <Link to={`/item/${product.id}`}>
          <img
            src={product.img}
            alt={product.name}
            className="product-image"
            loading="lazy"
          />
        </Link>
      </div>

      <div className="product-info">
        <h2 className="product-name">
          {product.name}
        </h2>

        <span className="product-code">
          Set LEGO #{product.id}
        </span>

        <div className="product-bottom">
          <p className="product-price">
            $ {product.price.toLocaleString('es-UY')}
          </p>

          <p
            className={`product-stock ${
              product.stock > 0
                ? 'in-stock'
                : 'out-of-stock'
            }`}
          >
            {product.stock > 0
              ? 'Disponible'
              : 'Sin stock'}
          </p>

          <Link
            to={`/item/${product.id}`}
            className="product-button"
          >
            Ver detalle
          </Link>
        </div>
      </div>
    </article>
  )
}

export default Item