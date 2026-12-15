
import './App.css'

const products = [
  { id: 1, name: 'Fashion T-Shirt', price: 499, image: '👕' },
  { id: 2, name: 'Wireless Headphones', price: 999, image: '🎧' },
  { id: 3, name: 'Smart Watch', price: 1499, image: '⌚' },
]

function App() {
  return (
    <div className="app">
      <header className="navbar">
        <h1>ShopEase</h1>
        <nav>
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#cart">Cart 🛒</a>
        </nav>
      </header>

      <section className="hero" id="home">
        <h2>Welcome to ShopEase!</h2>
        <p>Your one-stop destination for online shopping.</p>
        <a href="#products" className="shop-button">Shop Now</a>
      </section>

      <section className="products" id="products">
        <h2>Our Products</h2>
        <p>Explore our latest collections.</p>

        <div className="product-container">
          {products.map((product) => (
            <div className="product-card" key={product.id}>
              <div className="product-image">{product.image}</div>
              <h3>{product.name}</h3>
              <h3 className="price">₹{product.price.toLocaleString('en-IN')}</h3>
              <button>Add to Cart</button>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default App
