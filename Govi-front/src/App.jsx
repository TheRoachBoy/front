import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";
import HomePage from "./pages/HomePage";
import ProductPage from "./pages/ProductPage";
import MessagesPage from "./pages/MessagesPage";
import AboutPage from "./pages/AboutPage";
import Login from "./pages/LoginPage";
import Register from "./components/login_register/Register";

function App() {
  return (
    <BrowserRouter>
      {/* Fixed Navbar */}
      <Navbar />

      {/* Add exact padding to offset navbar height */}
      <div className="pt-16 md:pt-20">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductPage />} />
          <Route path="/messages" element={<MessagesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </div>

      {/* Footer stays below content */}
      <Footer />
    </BrowserRouter>
  );
}

export default App;
