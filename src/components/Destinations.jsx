import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaArrowRight } from 'react-icons/fa';

const destinations = [
  {
    id: 1,
    title: 'Lalibela Rock Churches',
    description:
      'Ancient rock-hewn churches dating back to the 12th century, a UNESCO World Heritage site and one of the wonders of the world.',
    image:
      'https://images.unsplash.com/photo-1574602878828-60f0b7038f1e?w=800',
    location: 'Lalibela, Amhara Region',
  },
  {
    id: 2,
    title: 'Simien Mountains',
    description:
      'Dramatic mountain peaks, deep valleys, and unique wildlife including the Ethiopian wolf and gelada baboons.',
    image:
      'https://plus.unsplash.com/premium_photo-1675717302240-2f1ab23d9511?w=800',
    location: 'North Gondar, Amhara Region',
  },
  {
    id: 3,
    title: 'Danakil Depression',
    description:
      'One of the hottest places on Earth, featuring otherworldly landscapes, salt flats, and active volcanoes.',
    image:
      'https://images.unsplash.com/photo-1564101151838-630e722d7b1f?w=800',
    location: 'Afar Region',
  },
  {
    id: 4,
    title: 'Addis Ababa',
    description:
      'The vibrant capital city, home to the African Union, museums, markets, and a thriving food scene.',
    image:
      'https://images.unsplash.com/photo-1531973576160-7125cd663d86?w=800',
    location: 'Addis Ababa, Central Ethiopia',
  },
  {
    id: 5,
    title: 'Axum Ancient City',
    description:
      'The historic capital of the Aksumite Empire, featuring ancient obelisks, tombs, and the Ark of the Covenant.',
    image:
      'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800',
    location: 'Axum, Tigray Region',
  },
  {
    id: 6,
    title: 'Omo Valley',
    description:
      'A cultural treasure trove home to diverse indigenous tribes preserving ancient traditions and customs.',
    image:
      'https://images.unsplash.com/photo-1489392191049-f0e3b4d4e42d?w=800',
    location: 'Southern Nations Region',
  },
];

const DestinationCard = ({ destination, index }) => {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2, rootMargin: '0px 0px -50px 0px' }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <Link
      to={`/destination/${destination.id}`}
      ref={cardRef}
      className={`group relative overflow-hidden rounded-2xl shadow-xl cursor-pointer transition-all duration-700 block ${
        isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-12'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Image */}
      <div className="aspect-[4/5] overflow-hidden">
        <img
          src={destination.image}
          alt={destination.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

      {/* Content */}
      <div className="absolute inset-0 p-6 flex flex-col justify-end">
        {/* Location Badge */}
        <div className="flex items-center gap-1 text-amber-400 text-sm mb-2 transform -translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
          <FaMapMarkerAlt className="w-4 h-4" />
          <span>{destination.location}</span>
        </div>

        {/* Title */}
        <h3 className="text-2xl font-bold text-white mb-2 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
          {destination.title}
        </h3>

        {/* Description */}
        <p className="text-white/80 text-sm leading-relaxed mb-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
          {destination.description}
        </p>

        {/* CTA */}
        <span className="flex items-center gap-2 text-amber-400 font-medium text-sm opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-75">
          Explore More
          <FaArrowRight className="w-4 h-4" />
        </span>
      </div>
    </Link>
  );
};

const Destinations = () => {
  const [isHeaderVisible, setIsHeaderVisible] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsHeaderVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.3 }
    );

    if (headerRef.current) {
      observer.observe(headerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="destinations" className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          ref={headerRef}
          className={`text-center mb-16 transition-all duration-1000 ${
            isHeaderVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="inline-block px-4 py-1 bg-amber-100 text-amber-700 rounded-full text-sm font-medium mb-4">
            Popular Destinations
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Explore Ethiopia's
            <span className="text-amber-600"> Wonders</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            From ancient rock-hewn churches to dramatic mountain ranges,
            discover the diverse landscapes that make Ethiopia unique.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {destinations.map((destination, index) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Destinations;
