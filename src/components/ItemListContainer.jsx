import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import {
  getProducts,
  getProductsByCategory
} from '../services/productService'
import ItemList from './ItemList'
import './ItemListContainer.css'

const categoryNames = {
  'star-wars': 'Star Wars',
  ninjago: 'Ninjago',
  technic: 'Technic',
  marvel: 'Marvel',
  city: 'City'
}

function ItemListContainer({ greeting }) {
  const { id: categoryId } = useParams()

  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true

    async function loadProducts() {
      setLoading(true)
      setError(null)

      try {
        const products = categoryId
          ? await getProductsByCategory(categoryId)
          : await getProducts()

        if (active) {
          setItems(products)
        }
      } catch {
        if (active) {
          setError('No se pudieron cargar los productos.')
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    loadProducts()

    return () => {
      active = false
    }
  }, [categoryId])

  const title = categoryId
    ? categoryNames[categoryId] || 'Categoría no disponible'
    : greeting

  return (
    <section className="catalog-container">
      <h1>{title}</h1>

      <p>
        {categoryId
          ? 'Descubrí todos los sets de esta colección.'
          : 'Encontrá tu próxima aventura de construcción.'}
      </p>

      {loading ? (
        <div className="loading-container" role="status">
          <div className="loader"></div>
          <p>Cargando productos...</p>
        </div>
      ) : error ? (
        <div className="error-message" role="alert">
          {error}
        </div>
      ) : items.length === 0 ? (
        <div className="empty-message">
          No hay productos disponibles en esta categoría.
        </div>
      ) : (
        <>
          <div className="catalog-summary">
            {items.length} productos encontrados
          </div>

          <ItemList items={items} />
        </>
      )}
    </section>
  )
}

export default ItemListContainer