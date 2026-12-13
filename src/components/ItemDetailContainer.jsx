import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getProductById } from '../services/productService'
import ItemDetail from './ItemDetail'
import './ItemDetailContainer.css'

function ItemDetailContainer() {
  const { id: productId } = useParams()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true

    async function loadProduct() {
      setLoading(true)
      setError(null)
      setProduct(null)

      try {
        const result = await getProductById(productId)

        if (active) {
          setProduct(result)
        }
      } catch {
        if (active) {
          setError('No se encontró el producto solicitado.')
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    loadProduct()

    return () => {
      active = false
    }
  }, [productId])

  return (
    <section className="detail-container">

      <Link to="/" className="back-link">
        ← Volver al catálogo
      </Link>

      {loading ? (
        <div className="loading-container" role="status">
          <div className="loader"></div>
          <p>Cargando producto...</p>
        </div>
      ) : error ? (
        <div className="error-message" role="alert">
          {error}
        </div>
      ) : product ? (
        <ItemDetail
          key={product.id}
          product={product}
        />
      ) : (
        <div className="empty-message">
          Producto no disponible.
        </div>
      )}
    </section>
  )
}

export default ItemDetailContainer