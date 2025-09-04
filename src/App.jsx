import { Route, Routes } from "react-router-dom";
import BtnHeader from "./component/header/BtnHeader";
import TopHeader from "./component/header/TopHeader";
import Home from "./page/Home/Home";
import ProductDetails from "./page/productDetails/ProductDetails";
import Cart from "./page/Cart/Cart";
import About from "./page/About/About.jsx";
import Accessories from "./page/Accessories/Accessories.jsx";
import Blog from "./page/Blog/Blog.jsx";
import Contact from "./page/Contact/Contact.jsx";
import ContactMessages from "./page/ContactMessages/ContactMessages.jsx";
import { Toaster } from "react-hot-toast";
import ScrollToTop from "./component/ScrollToTop.jsx";
import { AnimatePresence } from "framer-motion";
import CategoryPage from './page/CategoryPage/CategoryPage';
import SearchResults from './page/SearchResults';
import Favorites from './page/favorites/Favorites';



function App() {
  return (
    <>
      <header>
        <TopHeader />
        <BtnHeader />
      </header>
 <Toaster  position="bottom-right" toastOptions={{
  style:{
    background: '#e9e9e9' , 
    borderRadius: '5px',
    border:'14px'

  }
 }}/>

 <ScrollToTop/>
 <AnimatePresence mode="wait">
   <Routes>
        <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
            <Route path="/Accessories" element={<Accessories />} />
              <Route path="/Blog" element={<Blog />} />
                        <Route path="/Contact" element={<Contact />} />
                        <Route path="/admin/messages" element={<ContactMessages />} />
                      <Route path="/favorites" element={<Favorites/>} />
        <Route path="/Cart" element={<Cart />} />
         <Route path="/search" element={<SearchResults/>} />
        <Route path="/products/:id" element={<ProductDetails />} />
         <Route path="/category/:category" element={<CategoryPage/>} />
      </Routes>
 </AnimatePresence>
   
    </>
  );
}

export default App;
