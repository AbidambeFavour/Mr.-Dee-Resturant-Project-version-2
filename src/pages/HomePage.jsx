import React, { useState, useEffect } from 'react';
import { Search, MapPin, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { recentActivities, categories, popularItems, featuredLocations, reviews } from '../data/mockData';
import Button from "@/components/Shared/Button.jsx";

const HomePage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();
  
  const heroImages = [
    "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=1600",
    "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1600",
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600"
  ];
  
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);
  
  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Search submitted');
    navigate('/search');
  };
  
  return (
    <div className="min-h-screen bg-pink-50">
      {/* Hero Section */}
      <div className="relative h-[400px] overflow-hidden">
        {heroImages.map((img, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              idx === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="absolute inset-0 bg-black bg-opacity-40"></div>
            <img 
              src={img} 
              alt={`Slide ${idx + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
        
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">
            Experience the BEST bites around you.
          </h1>
          
          <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-3 w-full max-w-2xl">
            <div className="flex-1 flex items-center bg-white rounded-full px-6 py-3 shadow-lg">
              <Search size={20} className="text-gray-400 mr-3" />
              <input
                type="text"
                placeholder="search"
                className="flex-1 border-none outline-none text-gray-700"
              />
            </div>
            <div className="flex items-center bg-white rounded-full px-6 py-3 shadow-lg md:w-64">
              <MapPin size={20} className="text-gray-400 mr-3" />
              <input
                type="text"
                placeholder="location"
                className="flex-1 border-none outline-none text-gray-700"
              />
            </div>
          </form>
        </div>
        
        {/* Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
          {heroImages.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-2 h-2 rounded-full transition-all ${
                idx === currentSlide ? 'bg-white w-8' : 'bg-white bg-opacity-50'
              }`}
            />
          ))}
        </div>
      </div>
      
      {/* Recent Activities Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Recent Activities</h2>
          <p className="text-gray-600">Actions performed recently</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {recentActivities.slice(0, 8).map((activity) => (
            <div 
              key={activity.id}
              className="bg-white rounded-lg p-4 shadow-card hover:shadow-card-hover transition-shadow cursor-pointer"
              onClick={() => console.log('Activity clicked:', activity.id)}
            >
              <div className="flex items-start gap-4 mb-3">
                <img 
                  src={activity.avatar} 
                  alt={activity.user}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1">
                  <p className="text-sm text-gray-900">
                    <span className="font-semibold">{activity.user}</span> {activity.action}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                </div>
                {activity.rating && (
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i}
                        size={14}
                        className={i < activity.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                      />
                    ))}
                  </div>
                )}
              </div>
              
              {activity.images && (
                <div className="grid grid-cols-3 gap-2">
                  {activity.images.map((img, idx) => (
                    <img
                      key={idx}
                      src={img}
                      alt={`Activity ${activity.id} image ${idx + 1}`}
                      className="w-full h-24 object-cover rounded-lg"
                    />
                  ))}
                </div>
              )}
              
              {activity.business && (
                <div className="mt-3">
                  <h4 className="font-semibold text-gray-900">{activity.business}</h4>
                </div>
              )}
            </div>
          ))}
        </div>
        
        <div className="text-center">
          <button 
            onClick={() => console.log('Show more activity')}
            className="text-primary hover:text-primary-dark font-medium"
          >
            Show more activity...
          </button>
        </div>
      </div>
      
      {/* Categories Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Categories</h2>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {categories.map((category, idx) => (
            <button
              key={idx}
              onClick={() => {
                console.log('Category clicked:', category.name);
                navigate(`/category/${category.name.toLowerCase().replace(/\s+/g, '-')}`);
              }}
              className="bg-white rounded-lg p-6 shadow-card hover:shadow-card-hover transition-shadow text-center"
            >
              <div className="text-2xl mb-2">
                {category.name === 'Restaurants' && '🍽️'}
                {category.name === 'Beauty and Spa' && '💆'}
                {category.name === 'Shopping' && '🛍️'}
                {category.name === 'Hotels' && '🏨'}
                {category.name === 'Auto Repair' && '🔧'}
                {category.name === 'Cleaning' && '🧹'}
                {category.name === 'Home Services' && '🏠'}
                {category.name === 'Snack Bar' && '☕'}
                {category.name === 'Nightlife' && '🌙'}
                {category.name === 'Games' && '🎮'}
                {category.name === 'Night Club' && '🎵'}
                {category.name === 'More...' && '➕'}
              </div>
              <p className="text-sm font-medium text-gray-900">{category.name}</p>
            </button>
          ))}
        </div>
      </div>
      
      {/* Popular Items Section */}
      <div className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Popular Items</h2>
            <p className="text-gray-600">Check out trending products</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {popularItems.map((item) => (
              <div 
                key={item.id}
                className="bg-pink-50 rounded-lg overflow-hidden shadow-card hover:shadow-card-hover transition-shadow cursor-pointer"
                onClick={() => console.log('Popular item clicked:', item.name)}
              >
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">{item.name}</h3>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <Star size={16} className="fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{item.rating} stars</span>
                    </div>
                    <span className="text-sm text-gray-600">{item.likes}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Featured Locations Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Featured Locations</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {featuredLocations.map((location) => (
            <div 
              key={location.id}
              className="bg-white rounded-lg p-6 shadow-card hover:shadow-card-hover transition-shadow cursor-pointer flex items-center gap-4"
              onClick={() => console.log('Featured location clicked:', location.name)}
            >
              <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center">
                <MapPin className="text-red-500" size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">{location.name}</h3>
                <p className="text-sm text-gray-600">{location.status}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center">
          <Button onClick={() => console.log('View more locations')}>
            Open Now
          </Button>
        </div>
      </div>
      
      {/* Customer Reviews Section */}
      <div className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Customer Reviews</h2>
            <p className="text-gray-600">See what people are saying</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {reviews.map((review) => (
              <div 
                key={review.id}
                className="bg-pink-50 rounded-lg p-6 shadow-card hover:shadow-card-hover transition-shadow cursor-pointer"
                onClick={() => console.log('Review clicked:', review.id)}
              >
                <div className="flex items-center gap-3 mb-4">
                  <img 
                    src={review.avatar} 
                    alt={review.user}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-gray-900">{review.user}</p>
                    <p className="text-xs text-gray-500">{review.date}</p>
                  </div>
                </div>
                <p className="text-sm text-gray-700 mb-3">{review.text}</p>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i}
                      size={14}
                      className={i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;







