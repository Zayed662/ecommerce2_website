import React, { useEffect, useState } from 'react';
import HeroSlider from '../../component/header/HeroSlider';
import './Home.css';
import SlideProducts from '../../component/SlideProducts/SlideProducts';
import SlideProductLoading from '../../component/SlideProducts/SlideProductLoading';
import PageTransition from '../../component/PageTransition';

const Categories = [
  "smartphones",
  "laptops",
  "mens-watches",
  "mobile-accessories",
  "sports-accessories",
  "sunglasses",
];

function Home() {
  const [products, setProducts] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const results = await Promise.all(
          Categories.map(async (category) => {
            const response = await fetch(`https://dummyjson.com/products/category/${category}`);
            const data = await response.json();
            return { [category]: data.products };
          })
        );

        const productsData = Object.assign({}, ...results);
        setProducts(productsData);
      } catch (error) {
        console.error("Error Fetching", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
  <PageTransition>
      <div>
      <HeroSlider />
      {loading ? (
        Categories.map((category) => (
      <SlideProductLoading key={category}/>
        ))
      ) : (
       
        <>
       
          {Categories.map((category, index) => (
            <SlideProducts
              key={category}
              data={products[category]}
              title={index === 0 ? "Mobile" : category.replace("-", "  ")}
            />
          ))}
        </>
      )}
    </div>
  </PageTransition>
  );
}

export default Home;
