import './ItemListContainer.css'

function ItemListContainer({ greeting }) {
  return (
    <section className="catalog-container">
      <h1>{greeting}</h1>
      <p>Encontrá tu próxima aventura de construcción.</p>
    </section>
  )
}

export default ItemListContainer