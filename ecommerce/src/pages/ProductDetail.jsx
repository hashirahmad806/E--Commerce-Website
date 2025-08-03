// ProductDetail.jsx
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

import "../styles/ProductDetail.css";
function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  if (!product) return <div>Loading product...</div>;
return (
  <div className="product-detail">
    <h2>{product.title}</h2>
    <img
      src={product.image}
      alt={product.title}
      className="product-image"
    />
    <p>{product.description}</p>
    <h3>${product.price}</h3>
  </div>
);

}

export default ProductDetail;
// This component fetches details of a specific product based on the ID from the URL parameters.
// It uses the `useEffect` hook to fetch product data when the component mounts and displays it.
// If the product is not yet loaded, it shows a loading message.
// The product details include the title, image, description, and price.



// This component fetches a list of products from an API and displays them on the home page.
// It uses the `useEffect` hook to fetch data when the component mounts and manages loading state.
// The products are displayed in a grid format, with each product rendered using the `ProductCard` component.