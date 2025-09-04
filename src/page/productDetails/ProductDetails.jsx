import React, { useEffect, useState } from "react";
import SlideProducts from "../../component/SlideProducts/SlideProducts";

import { useParams } from "react-router-dom";
import "./productDetails.css";

import ProductDetailsLoading from "./ProductDetailsLoading";
import SlideProductLoading from "../../component/SlideProducts/SlideProductLoading";
import ProductImages from "./ProductImages";
import ProductInfo from "./ProductInfo";
import PageTransition from "../../component/PageTransition";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loadingRelatedProducts, setLoadingRelatedProducts] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`https://dummyjson.com/products/${id}`);
        const data = await response.json();
        setProduct(data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  useEffect(() => {
    if (!product) return;

    setLoadingRelatedProducts(true);

    fetch(`https://dummyjson.com/products/category/${product.category}`)
      .then((response) => response.json())
      .then((data) => {
        setRelatedProducts(data.products);
      })
      .catch((error) => console.log(error))
      .finally(() => setLoadingRelatedProducts(false));
  }, [product]);

  if (!product) return <p>Product Not Found</p>;

  return (
<PageTransition key={id}> 
      <div>
      {loading ? (
        <ProductDetailsLoading />
      ) : (
        <div className="item-details">
          <div className="container">
            <ProductImages product={product} />

            <ProductInfo product={product} />
          </div>
        </div>
      )}

      {loadingRelatedProducts ? (
        <SlideProductLoading />
      ) : (
        <SlideProducts
          data={relatedProducts}
          title={product.category.replace("-", " ")}
        />
      )}
    </div>
</PageTransition>
  );
}

export default ProductDetails;
