import Navbar from './components/Navbar'
import ItemDetailContainer from './components/ItemDetailContainer'
import './components/ItemListContainer.css'
import './App.css'

function App() {
  return (
    <div className="app">
      <Navbar />

      <main className="main-content">
<ItemDetailContainer productId="75375" />
      </main>

      <footer className="footer">
        <p>© 2026 Brick Store · Proyecto académico</p>
      </footer>
    </div>
  )
}

export default App