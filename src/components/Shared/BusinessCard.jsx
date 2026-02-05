import React, { useState } from 'react';
import { Star, Heart, Play, MapPin, Phone, Globe } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from './Button';

const BusinessCard = ({ business, layout = 'grid' }) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const navigate = useNavigate();
  
  const handleCardClick = () => {
    navigate(`/business/${business.id}`);
  };
  
  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    setIsFavorite(!isFavorite);
    console.log('Favorite toggled for:', business.name);
  };
  
  if (layout === 'list') {
    return (
      <div 
        className="bg-white rounded-lg shadow-card hover:shadow-card-hover transition-shadow duration-200 p-4 cursor-pointer flex gap-4"
        onClick={handleCardClick}
      >
        <div className="relative w-24 h-24 flex-shrink-0">
          <img 
            src={business.image} 
            alt={business.name}
            className="w-full h-full object-cover rounded-lg"
          />
          <button
            onClick={handleFavoriteClick}
            className="absolute top-2 left-2 bg-white rounded-full p-1.5 shadow-md hover:bg-gray-50 transition-colors"
          >
            <Heart 
              size={16} 
              className={isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'}
            />
          </button>
        </div>
        
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">{business.name}</h3>
          
          <div className="flex items-center gap-2 mb-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i}
                  size={14}
                  className={i < Math.floor(business.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                />
              ))}
            </div>
            <span className="text-sm font-medium text-gray-700">{business.rating}</span>
            <span className="text-sm text-gray-500">({business.reviews} reviews)</span>
          </div>
          
          <p className="text-sm text-gray-600 mb-2">{business.category}</p>
          <p className="text-sm text-gray-700 line-clamp-2">{business.description}</p>
          
          <div className="flex gap-2 mt-3">
            <Button size="sm" variant="outline" onClick={(e) => { e.stopPropagation(); console.log('WhatsApp clicked'); }}>
              WhatsApp
            </Button>
            <Button size="sm" onClick={(e) => { e.stopPropagation(); console.log('Website clicked'); }}>
              Website
            </Button>
          </div>
        </div>
        
        <div className="flex flex-col gap-2">
          <button 
            onClick={(e) => { e.stopPropagation(); console.log('Star clicked'); }}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Star size={20} className="text-gray-600" />
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); console.log('Play clicked'); }}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Play size={20} className="text-gray-600" />
          </button>
        </div>
      </div>
    );
  }
  
  // Grid layout
  return (
    <div 
      className="bg-white rounded-lg shadow-card hover:shadow-card-hover transition-shadow duration-200 overflow-hidden cursor-pointer"
      onClick={handleCardClick}
    >
      <div className="relative h-48">
        <img 
          src={business.image} 
          alt={business.name}
          className="w-full h-full object-cover"
        />
        <button
          onClick={handleFavoriteClick}
          className="absolute top-3 right-3 bg-white rounded-full p-2 shadow-md hover:bg-gray-50 transition-colors"
        >
          <Heart 
            size={20} 
            className={isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'}
          />
        </button>
        {business.verified && (
          <div className="absolute bottom-3 left-3 bg-white rounded-full px-3 py-1 shadow-md">
            <span className="text-xs font-medium text-primary">✓ Verified</span>
          </div>
        )}
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{business.name}</h3>
        
        <div className="flex items-center gap-2 mb-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i}
                size={14}
                className={i < Math.floor(business.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
              />
            ))}
          </div>
          <span className="text-sm font-medium text-gray-700">{business.rating}</span>
          <span className="text-sm text-gray-500">({business.reviews} reviews)</span>
        </div>
        
        <p className="text-sm text-gray-600 mb-2">{business.category}</p>
        
        {business.location && (
          <div className="flex items-center gap-1 text-sm text-gray-600 mb-3">
            <MapPin size={14} />
            <span>{business.location}</span>
          </div>
        )}
        
        <p className="text-sm text-gray-700 line-clamp-2 mb-4">{business.description}</p>
        
        <div className="flex gap-2">
          <Button size="sm" variant="outline" fullWidth onClick={(e) => { e.stopPropagation(); console.log('WhatsApp clicked'); }}>
            WhatsApp
          </Button>
          <Button size="sm" fullWidth onClick={(e) => { e.stopPropagation(); console.log('Website clicked'); }}>
            Website
          </Button>
        </div>
      </div>
    </div>
  );
};

export default BusinessCard;
