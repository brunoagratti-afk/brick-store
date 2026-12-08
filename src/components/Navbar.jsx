import CartWidget from './CartWidget'
import './Navbar.css'

const categories = [
  'Star Wars',
  'Ninjago',
  'Technic',
  'Marvel',
  'City'
]

function Navbar() {
  return (
    <header className="header">
      <div className="announcement-bar">
        TU PRÓXIMA GRAN CONSTRUCCIÓN EMPIEZA ACÁ
      </div>

      <div className="navbar">
        <div className="navbar-content">
          <div className="brand">
            <div className="brand-icon">
              <span></span>
              <span></span>
              <span></span>
            </div>

            <div className="brand-text">
              <span className="brand-name">BRICK STORE</span>
              <span className="brand-slogan">CONSTRUÍ TU MUNDO</span>
            </div>
          </div>

          <CartWidget />
        </div>
      </div>

      <nav className="category-nav" aria-label="Categorías">
        <ul className="category-list">
          {categories.map((category) => (
            <li key={category}>
              <button type="button" className="category-link">
                {category}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Navbar