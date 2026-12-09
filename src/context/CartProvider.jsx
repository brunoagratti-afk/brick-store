import { useState, useEffect } from 'react'
import { CartContext } from './CartContext'

function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem('brick-store-cart')
      const parsedCart = savedCart ? JSON.parse(savedCart) : []

      return Array.isArray(parsedCart) ? parsedCart : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(
        'brick-store-cart',
        JSON.stringify(cart)
      )
    } catch {
      // El carrito sigue funcionando en memoria.
    }
  }, [cart])

  function addItem(item, quantity) {
    if (!Number.isInteger(quantity) || quantity <= 0) {
      return
    }

    setCart((prevCart) => {
      const existingItem = prevCart.find(
        (product) => product.id === item.id
      )

      const currentQuantity = existingItem
        ? existingItem.quantity
        : 0

      const newQuantity = currentQuantity + quantity

      if (newQuantity > item.stock) {
        return prevCart
      }

      if (existingItem) {
        return prevCart.map((product) =>
          product.id === item.id
            ? { ...item, quantity: newQuantity }
            : product
        )
      }

      return [...prevCart, { ...item, quantity }]
    })
  }

  function removeItem(itemId) {
    setCart((prevCart) =>
      prevCart.filter((product) => product.id !== itemId)
    )
  }

  function clear() {
    setCart([])
  }

  function isInCart(id) {
    return cart.some((product) => product.id === id)
  }

  function getItemQuantity(id) {
    const product = cart.find((item) => item.id === id)

    return product ? product.quantity : 0
  }

  const totalItems = cart.reduce(
    (total, product) => total + product.quantity,
    0
  )

  const totalPrice = cart.reduce(
    (total, product) =>
      total + product.price * product.quantity,
    0
  )

  return (
    <CartContext.Provider
      value={{
        cart,
        addItem,
        removeItem,
        clear,
        isInCart,
        getItemQuantity,
        totalItems,
        totalPrice
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export default CartProvider