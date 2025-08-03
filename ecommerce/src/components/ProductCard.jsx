// // ProductCard.jsx
// import { Link } from "react-router-dom";
// import "../styles/ProductCard.css";

// function ProductCard({ product }) {
//   return (
//     <div className="product-card">
//     <img src={product.image} alt={product.title} className="product-image" />
      
//       <h3>{product.title}</h3>
//       <h4 style={{color:'orange' ,fontWeight:'200px' , fontSize : '2rem'}}>${product.price}</h4>

//       {/* 👇 Link to Product Details Page */}
//       <Link to={`/product/${product.id}`}>
//         <button className="details-button">View Details</button>
//       </Link>
//     </div>
//   );
// }

// export default ProductCard;
// // This component displays a single product card with an image, title, price, and a button to view details.
// // It uses the `Link` component from `react-router-dom` to navigate to the product detail page when the button is clicked.





// ProductCard.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/ProductCard.css";

function ProductCard({ product }) {
  const [liked, setLiked] = useState(false);

  const toggleLike = () => setLiked(!liked);

  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} className="product-image" />

      <h3>{product.title}</h3>
      <h4 style={{ color: "orange", fontWeight: "200px", fontSize: "2rem" }}>
        ${product.price}
      </h4>

      {/* 👇 Like Button */}
      <button className="like-button" onClick={toggleLike}>
        {liked ? "💖 Liked" : "🤍 Like"}
      </button>

      {/* 👇 Link to Product Details Page */}
      <Link to={`/product/${product.id}`}>
        <button className="details-button">View Details</button>
      </Link>
    </div>
  );
}

export default ProductCard;
