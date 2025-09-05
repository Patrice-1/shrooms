import React from "react";
import "./App.css";
import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar.jsx";
import Home from "./components/Home.jsx";
import Products from "./components/Products.jsx";
import About from "./components/About.jsx";
import Contacts from "./components/Contacts.jsx";

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <div
        className="flex-grow bg-black text-white"
        style={{
          backgroundImage:
            "url('https://foragerchef.com/wp-content/uploads/2022/11/Mushroom-blend-2020-5.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contacts />} />
        </Routes>
      </div>

      <footer className="text-center p-4 bg-gray-900 text-white mt-auto">
        <p className="animate-pulse text-red-400">
          &copy; 2025 Shrooms App. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;
