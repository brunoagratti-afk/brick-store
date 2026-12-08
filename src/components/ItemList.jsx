import Item from './Item'
import './ItemList.css'

function ItemList({ items }) {
  return (
    <div className="product-grid">
      {items.map((product) => (
        <Item
          key={product.id}
          product={product}
        />
      ))}
    </div>
  )
}

export default ItemList