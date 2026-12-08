import { useState, useEffect } from 'react'
import { getProducts } from '../mock/asyncMock'
import ItemList from './ItemList'
import './ItemListContainer.css'

function ItemListContainer({ greeting }) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true

    async function loadProducts() {
      try {
        const products = await getProducts()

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
  }, [])

  return (
    <section className="catalog-container">
      <h1>{greeting}</h1>

      <p>Encontrá tu próxima aventura de construcción.</p>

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
          No hay productos disponibles.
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