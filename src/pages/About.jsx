import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { FaGlobeAfrica, FaBullseye, FaEye, FaArrowRight } from "react-icons/fa";

const About = () => {
  const [isHeroVisible, setIsHeroVisible] = useState(false);
  const [isContentVisible, setIsContentVisible] = useState(false);
  const heroRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const heroObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsHeroVisible(true);
          heroObserver.unobserve(entry.target);
        }
      },
      { threshold: 0.3 }
    );

    const contentObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsContentVisible(true);
          contentObserver.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: "-50px" }
    );

    if (heroRef.current) heroObserver.observe(heroRef.current);
    if (contentRef.current) contentObserver.observe(contentRef.current);

    return () => {
      heroObserver.disconnect();
      contentObserver.disconnect();
    };
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section ref={heroRef} className="relative h-[50vh] min-h-[400px] flex items-center justify-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1920"
            alt="Ethiopian Landscape"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
        </div>
        
        <div className={`relative z-10 text-center px-4 transition-all duration-1000 ${isHeroVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="inline-block px-4 py-1 bg-amber-500/20 backdrop-blur-sm text-amber-300 rounded-full text-sm font-medium mb-4 border border-amber-500/30">
            Who We Are
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            About Us
          </h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Dedicated to showcasing the beauty and wonder of Ethiopia to the world
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section ref={contentRef} className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Introduction */}
          <div className={`max-w-3xl mx-auto text-center mb-20 transition-all duration-1000 ${isContentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Promoting Ethiopian <span className="text-amber-600">Tourism</span>
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              VisitEthiopia is a passionate team of travel enthusiasts, historians, and cultural ambassadors 
              dedicated to introducing the world to the wonders of Ethiopia. From the ancient rock-hewn 
              churches of Lalibela to the vibrant traditions of the Omo Valley, we curate unforgettable 
              experiences that connect travelers with the heart and soul of this remarkable nation.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              With over a decade of experience in Ethiopian tourism, we have helped thousands of visitors 
              discover the cradle of humanity, where history, culture, and natural beauty converge in 
              spectacular fashion.
            </p>
          </div>

          {/* Mission & Vision */}
          <div className={`grid md:grid-cols-2 gap-8 mb-20 transition-all duration-1000 delay-200 ${isContentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            {/* Mission */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-8 lg:p-10 border border-amber-100">
              <div className="w-14 h-14 rounded-full bg-amber-600 flex items-center justify-center mb-6">
                <FaBullseye className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To promote sustainable tourism in Ethiopia by creating authentic, respectful, and 
                transformative travel experiences that benefit local communities while preserving 
                cultural heritage and natural environments for future generations.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-8 lg:p-10 border border-emerald-100">
              <div className="w-14 h-14 rounded-full bg-emerald-600 flex items-center justify-center mb-6">
                <FaEye className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To position Ethiopia as a premier global tourism destination, recognized worldwide 
                for its extraordinary historical sites, diverse cultures, stunning landscapes, and 
                warm hospitality, contributing to the nations economic growth and cultural exchange.
              </p>
            </div>
          </div>

          {/* Image Sections */}
          <div className="space-y-20">
            {/* Section 1: Image Left, Text Right */}
            <div className={`grid lg:grid-cols-2 gap-10 items-center transition-all duration-1000 delay-300 ${isContentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
                <img
                  src="https://images.unsplash.com/photo-1574602878828-60f0b7038f1e?w=800"
                  alt="Lalibela Rock Churches"
                  className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="lg:pl-6">
                <div className="flex items-center gap-3 mb-4">
                  <FaGlobeAfrica className="w-6 h-6 text-amber-600" />
                  <span className="text-sm font-medium text-amber-600 uppercase tracking-wide">Heritage</span>
                </div>
                <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
                  Preserving Ancient History
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Ethiopia is home to some of the worlds most remarkable historical treasures. 
                  From the 12th-century rock-hewn churches of Lalibela to the ancient obelisks of 
                  Axum, we work to preserve and share these incredible sites while educating visitors 
                  about their significance in human history.
                </p>
                <Link to="/contact" className="inline-flex items-center gap-2 text-amber-600 font-medium hover:text-amber-700 transition-colors group">
                  Plan Your Visit
                  <FaArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Section 2: Text Left, Image Right */}
            <div className={`grid lg:grid-cols-2 gap-10 items-center transition-all duration-1000 delay-400 ${isContentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
              <div className="lg:order-2 relative rounded-2xl overflow-hidden shadow-2xl group">
                <img
                  src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800"
                  alt="Ethiopian Cultural Dance"
                  className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="lg:order-1 lg:pr-6">
                <div className="flex items-center gap-3 mb-4">
                  <FaGlobeAfrica className="w-6 h-6 text-emerald-600" />
                  <span className="text-sm font-medium text-emerald-600 uppercase tracking-wide">Culture</span>
                </div>
                <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
                  Celebrating Cultural Diversity
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  With over 80 ethnic groups and 90 languages, Ethiopia is a mosaic of cultures. 
                  We facilitate respectful cultural exchanges that allow visitors to experience 
                  traditional ceremonies, music, dance, and daily life while supporting local 
                  communities and preserving indigenous traditions.
                </p>
                <Link to="/contact" className="inline-flex items-center gap-2 text-emerald-600 font-medium hover:text-emerald-700 transition-colors group">
                  Experience Culture
                  <FaArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Section 3: Image Left, Text Right */}
            <div className={`grid lg:grid-cols-2 gap-10 items-center transition-all duration-1000 delay-500 ${isContentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
                <img
                  src="https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=800"
                  alt="Simien Mountains"
                  className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="lg:pl-6">
                <div className="flex items-center gap-3 mb-4">
                  <FaGlobeAfrica className="w-6 h-6 text-purple-600" />
                  <span className="text-sm font-medium text-purple-600 uppercase tracking-wide">Nature</span>
                </div>
                <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
                  Protecting Natural Wonders
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  From the dramatic peaks of the Simien Mountains to the otherworldly landscapes 
                  of the Danakil Depression, Ethiopias natural beauty is breathtaking. We are 
                  committed to eco-friendly tourism practices that protect these precious ecosystems 
                  while allowing visitors to experience their majesty responsibly.
                </p>
                <Link to="/contact" className="inline-flex items-center gap-2 text-purple-600 font-medium hover:text-purple-700 transition-colors group">
                  Explore Nature
                  <FaArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
