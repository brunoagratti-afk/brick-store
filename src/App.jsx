import Navbar from './components/Navbar'
import ItemListContainer from './components/ItemListContainer'
import './App.css'

function App() {
  return (
    <div className="app">
      <Navbar />

      <main className="main-content">
        <section className="hero">
          <div className="hero-content">
            <span className="hero-label">
              EL MUNDO ES TUYO PARA CONSTRUIR
            </span>

            <h2>
              Grandes aventuras.
              <br />
              Pequeños ladrillos.
            </h2>

            <p>
              Descubrí tu próximo set favorito y llevá
              tu creatividad al siguiente nivel.
            </p>
          </div>
        </section>

        <ItemListContainer
          greeting="¡Bienvenidos a Brick Store!"
        />
      </main>

      <footer className="footer">
        <p>© 2026 Brick Store · Proyecto académico</p>
      </footer>
    </div>
  )
}

export default App