import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Layout from './components/Layout'
import ItemListContainer from './components/ItemListContainer'
import ItemDetailContainer from './components/ItemDetailContainer'

import Home from './pages/Home'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Login from './pages/Login'
import Register from './pages/Register'
import NotFound from './pages/NotFound'

import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>

          <Route index element={<Home />} />

          <Route
            path="category/:id"
            element={
              <ItemListContainer greeting="Explorá nuestros productos" />
            }
          />

          <Route
            path="item/:id"
            element={<ItemDetailContainer />}
          />

          <Route path="cart" element={<Cart />} />

          <Route path="checkout" element={<Checkout />} />

          <Route path="login" element={<Login />} />

          <Route path="register" element={<Register />} />

          <Route path="*" element={<NotFound />} />

        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App