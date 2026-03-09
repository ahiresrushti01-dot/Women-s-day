import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Quotes from "./components/Quotes";
import Leaders from "./components/Leaders";
import Gallery from "./components/Gallery";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <div>

      <Navbar />
      
      <Hero />

      <Quotes />

      <Leaders />

      <Gallery />

      <Footer />

    </div>
  );
}

export default App;

