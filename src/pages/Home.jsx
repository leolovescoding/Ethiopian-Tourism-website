import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Destinations from "../components/Destinations";
import Culture from "../components/Culture";
import Gallery from "../components/Gallery";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Destinations />
        <Culture />
        <Gallery />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
