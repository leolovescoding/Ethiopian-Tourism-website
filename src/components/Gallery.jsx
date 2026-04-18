import React, { useEffect, useRef, useState } from 'react';
import { FaExpand, FaHeart } from 'react-icons/fa';

const galleryImages = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800',
    alt: 'Ethiopian Highlands',
    category: 'Nature',
    span: 'col-span-1 row-span-1',
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1574602878828-60f0b7038f1e?w=800',
    alt: 'Lalibela Church',
    category: 'History',
    span: 'col-span-1 md:col-span-2 row-span-1 md:row-span-2',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=800',
    alt: 'Coffee Ceremony',
    category: 'Culture',
    span: 'col-span-1 row-span-1',
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=800',
    alt: 'Simien Mountains',
    category: 'Nature',
    span: 'col-span-1 row-span-1',
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1489392191049-f0e3b4d4e42d?w=800',
    alt: 'Omo Valley Tribe',
    category: 'People',
    span: 'col-span-1 row-span-1',
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800',
    alt: 'Axum Obelisks',
    category: 'History',
    span: 'col-span-1 row-span-1',
  },
  {
    id: 7,
    src: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800',
    alt: 'Traditional Dance',
    category: 'Culture',
    span: 'col-span-1 md:col-span-2 row-span-1',
  },
  {
    id: 8,
    src: 'https://images.unsplash.com/photo-1534126682782-84473357197c?w=800',
    alt: 'Traditional Dress',
    category: 'Culture',
    span: 'col-span-1 row-span-1',
  },
  {
    id: 9,
    src: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800',
    alt: 'Danakil Depression',
    category: 'Nature',
    span: 'col-span-1 row-span-1',
  },
  {
    id: 10,
    src: 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=800',
    alt: 'Ethiopian Food',
    category: 'Food',
    span: 'col-span-1 row-span-1',
  },
  {
    id: 11,
    src: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800',
    alt: 'Ethiopian Landscape',
    category: 'Nature',
    span: 'col-span-1 md:col-span-2 row-span-1',
  },
  {
    id: 12,
    src: 'https://images.unsplash.com/photo-1647316703389-e114712500e5?w=800',
    alt: 'Addis Ababa City',
    category: 'Urban',
    span: 'col-span-1 row-span-1',
  },
];

const GalleryItem = ({ image, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const itemRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsLoaded(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    if (itemRef.current) {
      observer.observe(itemRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={itemRef}
      className={`${image.span} overflow-hidden rounded-xl group cursor-pointer transition-all duration-700 ${
        isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 50}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative w-full h-full min-h-[200px] md:min-h-[250px]">
        <img
          src={image.src}
          alt={image.alt}
          className={`w-full h-full object-cover transition-transform duration-700 ${
            isHovered ? 'scale-110' : 'scale-100'
          }`}
          loading="lazy"
        />

        {/* Overlay */}
        <div
          className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Category Badge */}
        <div
          className={`absolute top-3 left-3 px-3 py-1 bg-amber-500 text-white text-xs font-medium rounded-full transition-all duration-300 ${
            isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
          }`}
        >
          {image.category}
        </div>

        {/* Actions */}
        <div
          className={`absolute top-3 right-3 flex gap-2 transition-all duration-300 ${
            isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
          }`}
        >
          <button className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/40 transition-colors">
            <FaHeart className="w-4 h-4 text-white" />
          </button>
          <button className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/40 transition-colors">
            <FaExpand className="w-4 h-4 text-white" />
          </button>
        </div>

        {/* Caption */}
        <div
          className={`absolute bottom-0 left-0 right-0 p-4 transition-all duration-300 ${
            isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <h3 className="text-white font-semibold text-lg">{image.alt}</h3>
        </div>
      </div>
    </div>
  );
};

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [isHeaderVisible, setIsHeaderVisible] = useState(false);
  const headerRef = useRef(null);

  const filters = ['All', 'Nature', 'Culture', 'History', 'People'];

  const filteredImages =
    activeFilter === 'All'
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeFilter);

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
    <section className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          ref={headerRef}
          className={`text-center mb-12 transition-all duration-1000 ${
            isHeaderVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="inline-block px-4 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium mb-4">
            Visual Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Gallery of <span className="text-purple-600">Ethiopia</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A visual collection showcasing the beauty, diversity, and rich
            heritage of Ethiopia.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-purple-600 text-white shadow-lg scale-105'
                  : 'bg-white text-gray-600 hover:bg-purple-50 hover:text-purple-600 shadow-sm'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-auto">
          {filteredImages.map((image, index) => (
            <GalleryItem key={image.id} image={image} index={index} />
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-12">
          <button className="px-8 py-3 border-2 border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white rounded-full font-medium transition-all duration-300">
            View More Photos
          </button>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
