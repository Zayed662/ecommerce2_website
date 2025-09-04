// ProductImages.js
import React from "react";

const ProductImages = ({ product }) => {
  if (!product || !product.images) return null;

  return (
    <div className="images-item">
      <div className="big-image">
        <img id="big-img" src={product.images[0]} alt={product.title} />
      </div>
      <div className="small-image">
        {product.images.map((img, index) => (
          <div className="sm-img" key={index}>
            <img
              src={img}
              alt={product.title}
              onClick={() => (document.getElementById("big-img").src = img)}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductImages;
