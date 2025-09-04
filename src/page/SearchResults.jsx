import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom';
import PageTransition from './../component/PageTransition';
import SlideProductLoading from './../component/SlideProducts/SlideProductLoading';
import Product from './../component/SlideProducts/Product';

function SearchResults() {
    const [results, setResults] = useState([]);
    const query = new URLSearchParams(useLocation().search).get("query");
    const[loading, setLoading] = useState(true);
    console.log(query);
    useEffect(() =>{
        const fetchResults = async (params) => {
            try{
                const res = await fetch (
                    `https://dummyjson.com/products/search?${query}`
                )
                const data = await res.json();
                setResults(data.products || [])
            }catch(error){
                console.log("Search Error :" , error)
            }finally{
                setLoading(false)
            }
        }
         if (query) fetchResults();
    }, [query])
    
  return (
    <PageTransition key={query}>
 <div className="category_products">
      {loading ? (
        <SlideProductLoading key={query} />
      ) : results.length > 0 ? (
       
        <div className="container">
          <div className="top-slide slide">
            <h2> Results for : {query}</h2>
        
          </div>
          <div className="products">
            {results.map((item, index) => (
              <Product item={item} key={index} />
            ))}
          </div>
        </div>
    
      )
       : <div className="container">
        <p>Np Results found.</p>
       </div>
      }
    </div>

    </PageTransition>
  )
}

export default SearchResults