import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard.jsx";
import "../styles/Home.css";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
  const fetchProducts = async () => {
    try {
      const response = await fetch("https://fakestoreapi.com/products");
      if (!response.ok) throw new Error("Failed to fetch");
      const data = await response.json();
      setProducts(data);
      setLoading(false); // ✅ Add this line!
    } catch (error) {
      console.error("Error fetching products:", error);
      setLoading(false); // ✅ Optional: hide loader even if error occurs
    }
  };

  fetchProducts();
}, []);


  if (loading) {
    return <div className="loading">Loading home products...</div>;
  }

  return (
    <div className="home">
      <div class="hero-section">
  <h1>Welcome to <span class="brand-name">MyShop</span> 🛍️</h1>
  <p class="hero-subheading">
    Your one-stop destination for unbeatable deals on electronics, fashion, jewelry, and more.
    We bring you top-quality products at prices you'll love.
  </p>
  <p class="hero-subheading">
    Browse our latest collections and discover exclusive offers tailored just for you. Fast shipping, secure payments, and customer-first service — always.
  </p>
  {/* <button class="shop-now-button">Shop Now</button> */}
</div>

      <section className="product-grid">
        {products.map((product) => (
  <ProductCard key={product.id} product={product} />
))}

      </section>
    </div>
  );
}

export default Home;
// This component fetches a list of products from an API and displays them on the home page.
// It uses the `useEffect` hook to fetch data when the component mounts and manages loading state.
// The products are displayed in a grid format, with each product rendered using the `ProductCard` component. 