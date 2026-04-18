import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { bookingAPI, favoriteAPI } from '../services/api';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { FaCalendar, FaMapMarkerAlt, FaUsers, FaDollarSign, FaHeart, FaArrowRight, FaCheckCircle, FaClock, FaTimesCircle } from 'react-icons/fa';

const Dashboard = () => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  
  const [bookings, setBookings] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('bookings');

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    fetchData();
  }, [isAuthenticated]);

  const fetchData = async () => {
    try {
      const [bookingsRes, favoritesRes] = await Promise.all([
        bookingAPI.getMyBookings(),
        favoriteAPI.getMyFavorites()
      ]);
      setBookings(bookingsRes.data);
      setFavorites(favoritesRes.data);
    } catch (err) {
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'CONFIRMED':
        return <FaCheckCircle className="w-5 h-5 text-green-500" />;
      case 'PENDING':
        return <FaClock className="w-5 h-5 text-amber-500" />;
      case 'CANCELLED':
        return <FaTimesCircle className="w-5 h-5 text-red-500" />;
      default:
        return <FaClock className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'CONFIRMED':
        return 'bg-green-100 text-green-700';
      case 'PENDING':
        return 'bg-amber-100 text-amber-700';
      case 'CANCELLED':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    
    try {
      await bookingAPI.cancel(bookingId);
      fetchData();
    } catch (err) {
      console.error('Error cancelling booking:', err);
    }
  };

  const removeFavorite = async (destinationId) => {
    try {
      await favoriteAPI.remove(destinationId);
      fetchData();
    } catch (err) {
      console.error('Error removing favorite:', err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-amber-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Header */}
      <div className="pt-24 pb-12 bg-gradient-to-br from-amber-600 to-orange-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
              <span className="text-2xl font-bold text-white">
                {user?.name?.charAt(0).toUpperCase()}
              </span>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">{user?.name}</h1>
              <p className="text-white/80">{user?.email}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('bookings')}
            className={`pb-4 px-2 font-medium transition-colors relative ${
              activeTab === 'bookings' 
                ? 'text-amber-600' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            My Bookings ({bookings.length})
            {activeTab === 'bookings' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-600" />
            )}
          </button>
          <button
            onClick={() => setActiveTab('favorites')}
            className={`pb-4 px-2 font-medium transition-colors relative ${
              activeTab === 'favorites' 
                ? 'text-amber-600' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Wishlist ({favorites.length})
            {activeTab === 'favorites' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-600" />
            )}
          </button>
        </div>

        {/* Bookings Tab */}
        {activeTab === 'bookings' && (
          <div className="space-y-4">
            {bookings.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-2xl">
                <FaCalendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No bookings yet</h3>
                <p className="text-gray-500 mb-6">Start exploring and book your first trip!</p>
                <button
                  onClick={() => navigate('/destinations')}
                  className="px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-medium transition-colors"
                >
                  Explore Destinations
                </button>
              </div>
            ) : (
              bookings.map((booking) => (
                <div key={booking.id} className="bg-white rounded-2xl shadow-lg overflow-hidden">
                  <div className="flex flex-col md:flex-row">
                    <div className="md:w-48 h-48 md:h-auto flex-shrink-0">
                      <img
                        src={booking.destination.imageUrl || 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=400'}
                        alt={booking.destination.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 mb-1">
                            {booking.destination.name}
                          </h3>
                          <div className="flex items-center gap-2 text-gray-500 text-sm">
                            <FaMapMarkerAlt />
                            {booking.destination.location}
                          </div>
                        </div>
                        <span className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${getStatusClass(booking.status)}`}>
                          {getStatusIcon(booking.status)}
                          {booking.status}
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-4 mb-4">
                        <div className="flex items-center gap-2 text-gray-600">
                          <FaCalendar className="text-amber-500" />
                          <span className="text-sm">{booking.startDate} - {booking.endDate}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <FaUsers className="text-amber-500" />
                          <span className="text-sm">{booking.guestCount} guests</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <FaDollarSign className="text-amber-500" />
                          <span className="text-sm font-medium">${booking.totalPrice}</span>
                        </div>
                      </div>

                      {booking.specialRequests && (
                        <p className="text-sm text-gray-500 mb-4">
                          Special requests: {booking.specialRequests}
                        </p>
                      )}

                      {booking.status !== 'CANCELLED' && booking.status !== 'COMPLETED' && (
                        <button
                          onClick={() => handleCancelBooking(booking.id)}
                          className="text-red-600 hover:text-red-700 text-sm font-medium"
                        >
                          Cancel Booking
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Favorites Tab */}
        {activeTab === 'favorites' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favorites.length === 0 ? (
              <div className="md:col-span-2 lg:col-span-3 text-center py-12 bg-white rounded-2xl">
                <FaHeart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Your wishlist is empty</h3>
                <p className="text-gray-500 mb-6">Save destinations you love to plan your trip later!</p>
                <button
                  onClick={() => navigate('/destinations')}
                  className="px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-medium transition-colors"
                >
                  Explore Destinations
                </button>
              </div>
            ) : (
              favorites.map((favorite) => (
                <div key={favorite.id} className="bg-white rounded-2xl shadow-lg overflow-hidden group">
                  <div className="relative h-48">
                    <img
                      src={favorite.destination.imageUrl || 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=400'}
                      alt={favorite.destination.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <button
                      onClick={() => removeFavorite(favorite.destination.id)}
                      className="absolute top-3 right-3 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-red-50 transition-colors"
                    >
                      <FaHeart className="w-5 h-5 text-red-500" />
                    </button>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-gray-900 mb-1">{favorite.destination.name}</h3>
                    <p className="text-sm text-gray-500 mb-3 flex items-center gap-1">
                      <FaMapMarkerAlt className="text-amber-500" />
                      {favorite.destination.location}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-amber-600 font-bold">${favorite.destination.price}/day</span>
                      <button
                        onClick={() => navigate(`/destination/${favorite.destination.id}`)}
                        className="flex items-center gap-1 text-amber-600 hover:text-amber-700 font-medium text-sm"
                      >
                        View <FaArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Dashboard;
