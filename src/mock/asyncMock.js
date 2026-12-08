const products = [
  {
    id: '75375',
    name: 'Millennium Falcon',
    price: 5990,
    category: 'star-wars',
    img: '/images/75375.jpg',
    stock: 8,
    description: 'Construí la legendaria nave de Star Wars con este increíble modelo de colección.'
  },
  {
    id: '75356',
    name: 'Executor Super Star Destroyer',
    price: 5490,
    category: 'star-wars',
    img: '/images/75356.jpg',
    stock: 5,
    description: 'Recreá la impresionante nave imperial de Darth Vader con un modelo lleno de detalles.'
  },
  {
    id: '75355',
    name: 'X-Wing Starfighter',
    price: 10990,
    category: 'star-wars',
    img: '/images/75355.jpg',
    stock: 4,
    description: 'Una de las naves más icónicas de la saga Star Wars, ideal para coleccionistas.'
  },
  {
    id: '71756',
    name: 'Hydro Bounty',
    price: 7490,
    category: 'ninjago',
    img: '/images/71756.jpg',
    stock: 6,
    description: 'Explorá las profundidades del océano junto a los ninjas con esta increíble nave submarina.'
  },
  {
    id: '71797',
    name: "Destiny's Bounty",
    price: 8990,
    category: 'ninjago',
    img: '/images/71797.jpg',
    stock: 7,
    description: 'Embarcate en nuevas aventuras con la emblemática nave voladora del equipo Ninjago.'
  },
  {
    id: '71765',
    name: 'Ninja Ultra Combo Mech',
    price: 6490,
    category: 'ninjago',
    img: '/images/71765.jpg',
    stock: 9,
    description: 'Combiná los vehículos de los ninjas para construir un poderoso robot de combate.'
  },
  {
    id: '42161',
    name: 'Lamborghini Huracán Tecnica',
    price: 4290,
    category: 'technic',
    img: '/images/42161.jpg',
    stock: 12,
    description: 'Descubrí la ingeniería de Lamborghini con este deportivo LEGO Technic de color verde.'
  },
  {
    id: '42154',
    name: '2022 Ford GT',
    price: 7990,
    category: 'technic',
    img: '/images/42154.jpg',
    stock: 6,
    description: 'Construí una detallada réplica del Ford GT y descubrí sus características mecánicas.'
  },
  {
    id: '42151',
    name: 'Bugatti Bolide',
    price: 3990,
    category: 'technic',
    img: '/images/42151.jpg',
    stock: 10,
    description: 'Experimentá la velocidad y el diseño de uno de los superdeportivos más impresionantes.'
  },
  {
    id: '76269',
    name: 'Avengers Tower',
    price: 29990,
    category: 'marvel',
    img: '/images/76269.jpg',
    stock: 3,
    description: 'Recreá momentos memorables del universo Marvel con la espectacular Torre de los Vengadores.'
  },
  {
    id: '76191',
    name: 'Infinity Gauntlet',
    price: 5990,
    category: 'marvel',
    img: '/images/76191.jpg',
    stock: 8,
    description: 'Construí el legendario Guantelete del Infinito con sus seis gemas y exhibilo en tu colección.'
  },
  {
    id: '76178',
    name: 'Daily Bugle',
    price: 19990,
    category: 'marvel',
    img: '/images/76178.jpg',
    stock: 0,
    description: 'Sumergite en el universo de Spider-Man con el emblemático edificio del Daily Bugle.'
  },
  {
    id: '60337',
    name: 'Tren de pasajeros',
    price: 8990,
    category: 'city',
    img: '/images/60337.jpg',
    stock: 5,
    description: 'Recorré LEGO City con este moderno tren de pasajeros y creá tus propias aventuras.'
  },
  {
    id: '60316',
    name: 'Estación de policía',
    price: 5490,
    category: 'city',
    img: '/images/60316.jpg',
    stock: 11,
    description: 'Protegé las calles de LEGO City con una estación de policía llena de posibilidades de juego.'
  },
  {
    id: '60320',
    name: 'Estación de bomberos',
    price: 4990,
    category: 'city',
    img: '/images/60320.jpg',
    stock: 7,
    description: 'Respondé a las emergencias de LEGO City con esta estación de bomberos y sus vehículos.'
  }
]

export function getProducts() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products)
    }, 2000)
  })
}

export function getProductById(productId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const product = products.find(
        (item) => item.id === String(productId)
      )

      if (product) {
        resolve(product)
      } else {
        reject(new Error('Producto no encontrado.'))
      }
    }, 800)
  })
}

export function getProductsByCategory(categoryId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const filteredProducts = products.filter(
        (product) => product.category === categoryId
      )

      resolve(filteredProducts)
    }, 1000)
  })
}