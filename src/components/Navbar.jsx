import { Link, NavLink } from 'react-router-dom'
import CartWidget from './CartWidget'
import './Navbar.css'

const categories = [
  { id: 'star-wars', name: 'Star Wars' },
  { id: 'ninjago', name: 'Ninjago' },
  { id: 'technic', name: 'Technic' },
  { id: 'marvel', name: 'Marvel' },
  { id: 'city', name: 'City' }
]

function Navbar() {
  return (
    <header className="header">
      <div className="announcement-bar">
        TU PRÓXIMA GRAN CONSTRUCCIÓN EMPIEZA ACÁ
      </div>

      <div className="navbar">
        <div className="navbar-content">

          <Link to="/" className="brand">
            <div className="brand-icon">
              <span></span>
              <span></span>
              <span></span>
            </div>

            <div className="brand-text">
              <span className="brand-name">
                BRICK STORE
              </span>

              <span className="brand-slogan">
                CONSTRUÍ TU MUNDO
              </span>
            </div>
          </Link>

          <Link to="/cart" aria-label="Ver carrito">
            <CartWidget />
          </Link>

        </div>
      </div>

      <nav className="category-nav" aria-label="Categorías">
        <ul className="category-list">

          {categories.map((category) => (
            <li key={category.id}>
              <NavLink
                to={`/category/${category.id}`}
                className={({ isActive }) =>
                  `category-link ${isActive ? 'active' : ''}`
                }
              >
                {category.name}
              </NavLink>
            </li>
          ))}

        </ul>
      </nav>
    </header>
  )
}

export default Navbar