import {
  collection,
  addDoc,
  serverTimestamp
} from 'firebase/firestore'

import { db, auth } from '../firebase/config'
import { getProductById } from './productService'

export async function createOrder(user, buyer, cart) {
  if (!user || auth.currentUser?.uid !== user.uid) {
    throw new Error('Debés iniciar sesión para comprar.')
  }

  if (!Array.isArray(cart) || cart.length === 0) {
    throw new Error('El carrito está vacío.')
  }

  const requiredFields = [
    'firstName',
    'lastName',
    'phone',
    'address',
    'city'
  ]

  if (requiredFields.some(
    (field) => !buyer[field]?.trim()
  )) {
    throw new Error('Completá los datos obligatorios.')
  }

  const items = await Promise.all(
    cart.map(async (product) => {
      const currentProduct = await getProductById(product.id)

      if (
        !Number.isInteger(product.quantity) ||
        product.quantity < 1 ||
        product.quantity > currentProduct.stock
      ) {
        throw new Error(
          `Stock insuficiente para ${product.name}.`
        )
      }

      if (currentProduct.price !== product.price) {
        throw new Error(
          `El precio de ${product.name} cambió. ` +
          'Eliminá el producto del carrito y agregalo nuevamente.'
        )
      }

      return {
        id: currentProduct.id,
        name: currentProduct.name,
        price: currentProduct.price,
        quantity: product.quantity,
        subtotal: currentProduct.price * product.quantity
      }
    })
  )

  const total = items.reduce(
    (sum, item) => sum + item.subtotal,
    0
  )

  const order = {
    userId: user.uid,
    userEmail: user.email,

    buyer: {
      firstName: buyer.firstName.trim(),
      lastName: buyer.lastName.trim(),
      email: user.email,
      phone: buyer.phone.trim(),
      address: buyer.address.trim(),
      city: buyer.city.trim(),
      notes: buyer.notes.trim()
    },

    items,
    total,
    currency: 'UYU',
    status: 'pending',
    createdAt: serverTimestamp()
  }

  const orderRef = await addDoc(
    collection(db, 'orders'),
    order
  )

  return orderRef.id
}