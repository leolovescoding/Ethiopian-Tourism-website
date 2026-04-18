import React, { useEffect, useRef, useState } from 'react';
import { FaCoffee, FaMusic, FaTshirt } from 'react-icons/fa';

const cultureItems = [
  {
    id: 1,
    title: 'Coffee Ceremony',
    description:
      'Experience the traditional Ethiopian coffee ceremony, a ritual of hospitality and community that has been practiced for centuries. Ethiopia is the birthplace of coffee, and this ceremony is an integral part of social life.',
    image:
      'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=800',
    icon: FaCoffee,
    color: 'from-amber-600 to-orange-600',
  },
  {
    id: 2,
    title: 'Traditional Dance',
    description:
      'Witness the vibrant traditional dances of Ethiopia, from the shoulder-shaking Eskista to regional dances that tell stories of history, celebration, and community bonding.',
    image:
      'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800',
    icon: FaMusic,
    color: 'from-purple-600 to-pink-600',
  },
  {
    id: 3,
    title: 'Habesha Kemis',
    description:
      'Admire the beautiful traditional Ethiopian clothing, featuring handwoven cotton fabrics with intricate embroidery. The Habesha Kemis represents elegance and cultural pride.',
    image:
      'https://images.unsplash.com/photo-1534126682782-84473357197c?w=800',
    icon: FaTshirt,
    color: 'from-emerald-600 to-teal-600',
  },
];

const Culture = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 lg:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="inline-block px-4 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium mb-4">
            Rich Heritage
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Ethiopian <span className="text-emerald-600">Culture</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Immerse yourself in the vibrant traditions that have been passed
            down through generations in this ancient land.
          </p>
        </div>

        {/* Culture Items Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {cultureItems.map((item, index) => {
            const Icon = item.icon;
            const isHovered = hoveredItem === item.id;

            return (
              <div
                key={item.id}
                className={`group relative rounded-2xl overflow-hidden shadow-xl transition-all duration-700 ${
                  isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-12'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
                onMouseEnter={() => setHoveredItem(item.id)}
                onMouseLeave={() => setHoveredItem(null)}
              >
                {/* Background Image */}
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className={`w-full h-full object-cover transition-transform duration-700 ${
                      isHovered ? 'scale-110' : 'scale-100'
                    }`}
                  />
                </div>

                {/* Gradient Overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${item.color} opacity-60 transition-opacity duration-500 ${
                    isHovered ? 'opacity-80' : 'opacity-60'
                  }`}
                />

                {/* Content */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                  {/* Icon */}
                  <div
                    className={`w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-4 transition-all duration-500 ${
                      isHovered ? 'scale-110 bg-white/30' : 'scale-100'
                    }`}
                  >
                    <Icon className="w-7 h-7 text-white" />
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold mb-3">{item.title}</h3>

                  {/* Description */}
                  <p
                    className={`text-white/90 text-sm leading-relaxed transition-all duration-500 ${
                      isHovered
                        ? 'opacity-100 translate-y-0'
                        : 'opacity-0 translate-y-4 lg:opacity-100 lg:translate-y-0'
                    }`}
                  >
                    {item.description}
                  </p>
                </div>

                {/* Border Effect */}
                <div
                  className={`absolute inset-0 rounded-2xl border-2 transition-all duration-500 ${
                    isHovered
                      ? 'border-white/50 scale-95'
                      : 'border-transparent scale-100'
                  }`}
                />
              </div>
            );
          })}
        </div>

        {/* Additional Culture Info */}
        <div
          className={`mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-center transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {[
            { number: '80+', label: 'Ethnic Groups' },
            { number: '2000+', label: 'Years of History' },
            { number: '90+', label: 'Languages' },
            { number: '9', label: 'UNESCO Sites' },
          ].map((stat, index) => (
            <div key={index} className="p-4">
              <div className="text-3xl md:text-4xl font-bold text-amber-600 mb-1">
                {stat.number}
              </div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Culture;
