
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Products from "./components/Products";

import Wishlist from "./pages/Wishlist";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import Orders from "./pages/Orders";
import About from "./pages/About";

import { Toaster } from "react-hot-toast";
import { CartProvider } from "./CartContext";
import { SearchProvider } from "./SearchContext";

function Home() {
  return (
    <>
      <Hero />
      <Products />
    </>
  );
}

function App() {
  return (
    <CartProvider>
      <SearchProvider>
        <BrowserRouter basename="/shoply">
          <Toaster position="top-right" />

          <Navbar />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/order-success" element={<OrderSuccess />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/about" element={<About />} />
          </Routes>

          <Footer />
        </BrowserRouter>
      </SearchProvider>
    </CartProvider>
  );
}

export default App;
