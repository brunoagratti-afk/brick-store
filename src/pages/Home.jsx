import ItemListContainer from '../components/ItemListContainer'

function Home() {
  return (
    <>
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
    </>
  )
}

export default Home