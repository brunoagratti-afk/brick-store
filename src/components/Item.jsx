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

        <img
          src={product.img}
          alt={product.name}
          className="product-image"
          loading="lazy"
        />
      </div>

      <div className="product-info">
        <h2 className="product-name">
          {product.name}
        </h2>

        <span className="product-code">
          Set LEGO #{product.id}
        </span>

        <p className="product-description">
          {product.description}
        </p>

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
              ? `${product.stock} unidades disponibles`
              : 'Sin stock'}
          </p>

          <button
            type="button"
            className="product-button"
          >
            Ver detalle
          </button>
        </div>
      </div>
    </article>
  )
}

export default Item