import React, { useContext } from "react";
import { FaRegHeart, FaShare, FaStar, FaStarHalfAlt } from "react-icons/fa";
import { TiShoppingCart } from "react-icons/ti";
import { CartContext } from './../../component/context/CartContext';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

function ProductInfo({ product }) {
  const { AddToCart ,cartItems, favorites, addToFavorites , removeFromFavorites  } = useContext(CartContext);
   const IsInCart = cartItems.some((i) => i.id === product.id);
  const navigate = useNavigate();

  const handleAddToCart = () => {
    AddToCart(product);
    toast.success(
      <div className="toast_wrapper">
        <img src={product.images[0]} alt="" className="toast_img" />
        <div className="toast_content">
          <strong>{product.title}</strong> added to Cart
          <div>
            <button className="btn" onClick={() => navigate("/cart")}>
              View Cart
            </button>
          </div>
        </div>
      </div>,
      { duration: 3500 }
    );
  };

  if (!product) return null;


//favorites
const IsInFav = favorites.some((i) => i.id === product.id);
const handleAddToFav = () =>{
  if(IsInFav){
removeFromFavorites(product.id)
  toast.error(`${product.title} removed From favorites`)
  }else{
  addToFavorites(product)
  toast.success(`${product.title} added To favorites`)
  }

}



  return (
    <div className="details-item">
      <h1 className="name">{product.title}</h1>

      <div className="stars">
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStarHalfAlt />
      </div>

      <p className="price">${product.price}</p>

      <h5>
        Availability : <span>{product.availabilityStatus}</span>
      </h5>

      <h5>
        Brand : <span>{product.brand}</span>
      </h5>

      <h5 className="description">{product.description}</h5>

      <h5 className="stock">
        <span>Hurry Up! Only {product.stock} products left in stock.</span>
      </h5>

      <button onClick={handleAddToCart} className={`btn ${IsInCart ? "in-cart" : ""}`} >
        {IsInCart ? "item in cart" : "Add to cart "}           <TiShoppingCart />
      </button>

      <div className="icons">
        <span    className={`${IsInFav ? "in-fav" : ""}`}  onClick={handleAddToFav}>
          <FaRegHeart />
        </span>
        <span>
          <FaShare />
        </span>
      </div>
    </div>
  );
}

export default ProductInfo;
