import React, { useContext } from "react";
import { FaStar } from "react-icons/fa";
import { FaStarHalfAlt } from "react-icons/fa";
import { FaCartArrowDown } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { FaShare } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { FaCheck } from "react-icons/fa";
import toast from "react-hot-toast";
import Cart from "./../../page/Cart/Cart";

function Product({ item }) {
  const navigate = useNavigate();
  const { cartItems, AddToCart, favorites, addToFavorites , removeFromFavorites } = useContext(CartContext);

  const IsInCart = cartItems.some((i) => i.id === item.id);
  const handleAddToCart = () => {
    AddToCart(item);
    toast.success(
      <div className="toast_wrapper">
        <img src={item.images[0]} alt="" className="toast_img" />
        <div className="toast_content">
          <strong>{item.title}</strong>
          added to Cart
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

//favorites
const IsInFav = favorites.some((i) => i.id === item.id);
const handleAddToFav = () =>{
  if(IsInFav){
removeFromFavorites(item.id)
  toast.error(`${item.title} removed From favorites`)
  }else{
  addToFavorites(item)
  toast.success(`${item.title} added To favorites`)
  }

}


  return (
    <div className={`product ${IsInCart ? "in-cart" : ""}`}>
      <Link to={`/products/${item.id}`}>
        <span className="status-cart">
          {" "}
          <FaCheck /> in cart
        </span>

        <div className="img-product">
          <img src={item.images[0]} alt="" />
        </div>
        <p className="name-product">{item.title}</p>
        <div className="stars">
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStarHalfAlt />
        </div>
        <p className="price">
          {" "}
          <span>$ {item.price}</span>
        </p>
      </Link>

      <div className="icons">
        <span className="btn-addTocCart" onClick={handleAddToCart}>
          <FaCartArrowDown />
        </span>
        <span className={`${IsInFav ? "in-fav" : ""}`}  onClick={handleAddToFav}>
          <FaRegHeart />
        </span>
        <span>
          <FaShare />
        </span>
      </div>
    </div>
  );
}

export default Product;
