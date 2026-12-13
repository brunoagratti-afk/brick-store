import {
  collection,
  getDocs,
  doc,
  getDoc,
  query,
  where
} from 'firebase/firestore'

import { db } from '../firebase/config'

const productsCollection = collection(db, 'products')

export async function getProducts() {
  const snapshot = await getDocs(productsCollection)

  return snapshot.docs.map((document) => ({
    ...document.data(),
    id: document.id
  }))
}

export async function getProductsByCategory(categoryId) {
  const categoryQuery = query(
    productsCollection,
    where('category', '==', categoryId)
  )

  const snapshot = await getDocs(categoryQuery)

  return snapshot.docs.map((document) => ({
    ...document.data(),
    id: document.id
  }))
}

export async function getProductById(productId) {
  const productRef = doc(db, 'products', String(productId))

  const snapshot = await getDoc(productRef)

  if (!snapshot.exists()) {
    throw new Error('El producto no existe.')
  }

  return {
    ...snapshot.data(),
    id: snapshot.id
  }
}