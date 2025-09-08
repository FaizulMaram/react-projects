import Accordian from "./Accordian";
import RandomColorGenerator from "./RandomColorGenerator";
import StarRating from "./StarRating";
import ImageSlider from "./ImageSlider";
import ImageSliderDD from "./ImageSliderDD";
import LoadMoreButton from "./LoadMoreButton";
import TreeView from "./TreeView";
import menus from "./menus";
import QRcodeGenerator from "./QRcodeGenerator";
import TicTacToe from "./TicTacToe";
import "./App.css";
import LightDarkMode from "./LightDarkMode";
import ScrollIndicator from "./ScrollIndicator";
import Tabs from "./Tabs";
import TabTest from "./TabTest";
import ModalTest from "./ModalTest";
import GithubProfileFinder from "./GithubProfileFinder";
import SearchAutocomplete from "./SearchAutocomplete";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import WeatherApp from "./WeatherApp";
import ShoppingHome from "./ShoppingHome";
import ShoppingCart from "./ShoppingCart";
import ExpenseTracker from "./ExpenseTracker";
import ExpenseAdd from "./ExpenseAdd";
import { useState } from "react";

function App() {
  const [cartItems, setCartItems] = useState([]);

   //Added to Cart
  const addToCart = (product) => {
    // Check if product already exists in cart
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id); // Check if product exists
      if (existing) {
        // If product exists, update quantity
        return prev.map(
          (item) =>
            item.id === product.id ? { ...item, qty: item.qty + 1 } : item // Update quantity
        );
      }
      return [...prev, { ...product, qty: 1 }]; // If product doesn't exist, add to cart
    });

    
  };

  const removeFromCart = (productId) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === productId);
      if (existing) {
        if (existing.qty === 1) {
          // If quantity is 1, remove item from cart
          return prev.filter((item) => item.id !== productId);
        }
        // If quantity is more than 1, decrease quantity
        return prev.map((item) =>
          item.id === productId ? { ...item, qty: item.qty - 1 } : item
        );
      }
      return prev;
    });
  };

  const style = { color: "pink", textAlign: "center", marginBottom: "2rem" };

  return (
    <Router>
      <Routes>
        <Route path="/accordian" element={<Accordian />} />
        <Route path="/random-color" element={<RandomColorGenerator />} />
        <Route path="/star-rating" element={<StarRating />} />
        <Route path="/image-slider" element={<ImageSlider />} />
        <Route path="/image-slider-dd" element={<ImageSliderDD url={'https://picsum.photos/v2/list'} page={'1'} limit={10} />} />
        <Route path="/load-more" element={<LoadMoreButton />} />
        <Route path="/qrcode" element={<QRcodeGenerator />} />
        <Route path="/tictactoe" element={<TicTacToe />} />
        <Route path="/light-dark" element={<LightDarkMode />} />
        <Route path="/scroll-indicator" element={<ScrollIndicator url={'https://dummyjson.com/products?limit=10'} />} />
        <Route path="/tabs" element={<TabTest />} />
        <Route path="/modal" element={<ModalTest />} />
        <Route path="/github-profile" element={<GithubProfileFinder />} />
        <Route path="/autocomplete" element={<SearchAutocomplete />} />
        {/* <Route path="/feature-flags" element={<FeatureFlags />} /> */}
        <Route path="/weather" element={<WeatherApp />} />
        <Route path="/e" element={<ExpenseTracker />} />
        <Route path="/ed" element={<ExpenseAdd />} />
        <Route
          path="/shopping"
          element={
            <ShoppingHome cartItems={cartItems} setCartItems={setCartItems} addToCart={addToCart} />
          }
        />
        <Route
          path="/cart"
          element={<ShoppingCart cartItems={cartItems} removeFromCart={removeFromCart} />}
        />
       
      </Routes>
    </Router>
  );
}

export default App;
