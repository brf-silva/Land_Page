//styles
import "./App.css";

//components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { BrowserRouter, Routes, Route } from "react-router-dom";

//hooks

//pages
import Home from "./pages/Home";
import Products from "./pages/Products";
import About from "./pages/About";
import Search from "./pages/Search";
import Details from "./pages/Details";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route
            path="/"
            element={<Home />}
          />
          <Route
            path="/products"
            element={<Products />}
          />
          <Route
            path="/about"
            element={<About />}
          />
          <Route
            path="/search"
            element={<Search />}
          />
          <Route
            path="/details/:id"
            element={<Details />}
          />
        </Routes>
      </BrowserRouter>
      <Footer />
    </div>
  );
}

export default App;
