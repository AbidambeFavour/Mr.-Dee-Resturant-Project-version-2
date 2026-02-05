// This file contains all remaining page components for the LocalLynk application
// Import this in App.jsx and use the exported components

import React, { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { Star, Heart, MapPin, Phone, Mail, Clock, Share2, Camera, ThumbsUp, MessageCircle, User, Bell, Search, CheckCircle, X, Menu, Plus } from 'lucide-react';
import Button from "@/components/Shared/Button.jsx";
import BusinessCard from "@/components/Shared/BusinessCard.jsx";
import { businesses, reviews, userProfile, adminActivities, menuItems, projects, serviceCategories, guaranteeFeatures } from '../data/mockData';

// ============================================================================
// LOGIN PAGE
// ============================================================================
export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login with:', email, password);
    // Simulate login
    navigate('/');
  };
  
  const handleSocialLogin = (provider) => {
    console.log('Login with:', provider);
    navigate('/');
  };
  
  return (
    <div className="min-h-screen relative">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1600)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4 py-12">
        <div className="bg-white bg-opacity-95 backdrop-blur-sm rounded-2xl p-8 w-full max-w-md shadow-2xl">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin size={32} className="text-white" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Log-In to LocalLynk</h2>
            <p className="text-gray-600">Link up with local businesses</p>
            <p className="text-sm text-gray-500 mt-2">
              By proceeding, you agree to the{' '}
              <a href="#" className="text-blue-500 hover:underline">terms</a>
              {' '}and{' '}
              <a href="#" className="text-blue-500 hover:underline">conditions</a>
              {' '}for this platform
            </p>
          </div>
          
          {/* Social Login Buttons */}
          <div className="space-y-3 mb-6">
            <Button 
              variant="secondary" 
              fullWidth
              onClick={() => handleSocialLogin('google')}
            >
              Continue with Google
            </Button>
            <Button 
              variant="secondary" 
              fullWidth
              onClick={() => handleSocialLogin('email')}
            >
              Continue with Email
            </Button>
            <Button 
              variant="secondary" 
              fullWidth
              onClick={() => handleSocialLogin('apple')}
            >
              Continue with Apple
            </Button>
          </div>
          
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500">or</span>
            </div>
          </div>
          
          {/* Email/Password Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
            <div>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
            <Button type="submit" fullWidth>
              Log-In
            </Button>
          </form>
          
          <p className="text-center text-sm text-gray-600 mt-6">
            New to LocalLynk?{' '}
            <button
              onClick={() => navigate('/signup')}
              className="text-blue-500 hover:underline font-medium"
            >
              Sign-Up
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// SIGNUP PAGE
// ============================================================================
export const SignUpPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreedToTerms: false
  });
  const navigate = useNavigate();
  
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Sign up with:', formData);
    navigate('/');
  };
  
  const handleSocialSignup = (provider) => {
    console.log('Sign up with:', provider);
    navigate('/');
  };
  
  return (
    <div className="min-h-screen relative">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1600)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4 py-12">
        <div className="bg-white bg-opacity-95 backdrop-blur-sm rounded-2xl p-8 w-full max-w-md shadow-2xl">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin size={32} className="text-white" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Sign-Up for LocalLynk</h2>
            <p className="text-gray-600">Link up with local businesses</p>
            <p className="text-sm text-gray-500 mt-2">
              By proceeding, you agree to the{' '}
              <a href="#" className="text-blue-500 hover:underline">terms</a>
              {' '}and{' '}
              <a href="#" className="text-blue-500 hover:underline">conditions</a>
              {' '}for this platform
            </p>
          </div>
          
          {/* Social Signup Buttons */}
          <div className="space-y-3 mb-6">
            <Button 
              variant="secondary" 
              fullWidth
              onClick={() => handleSocialSignup('google')}
            >
              Continue with Google
            </Button>
            <Button 
              variant="secondary" 
              fullWidth
              onClick={() => handleSocialSignup('email')}
            >
              Continue with Email
            </Button>
            <Button 
              variant="secondary" 
              fullWidth
              onClick={() => handleSocialSignup('apple')}
            >
              Continue with Apple
            </Button>
          </div>
          
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500">Or Continue with Google</span>
            </div>
          </div>
          
          {/* Signup Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <input
                type="text"
                placeholder="Enter your Email Name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
            <div>
              <input
                type="email"
                placeholder="Enter your Email Address"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
            <div>
              <input
                type="password"
                placeholder="Enter your Passwords"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
            <div>
              <input
                type="password"
                placeholder="Enter your Passwords again"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
            
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="terms"
                checked={formData.agreedToTerms}
                onChange={(e) => setFormData({...formData, agreedToTerms: e.target.checked})}
                className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                required
              />
              <label htmlFor="terms" className="text-sm text-gray-600">
                Agree To The{' '}
                <a href="#" className="text-primary hover:underline">Terms And Conditions</a>
              </label>
            </div>
            
            <Button type="submit" fullWidth>
              Register & Continue
            </Button>
          </form>
          
          <p className="text-center text-sm text-gray-600 mt-6">
            Already have an account?{' '}
            <button
              onClick={() => navigate('/login')}
              className="text-blue-500 hover:underline font-medium"
            >
              Sign In
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// BUSINESS DETAIL PAGE
// ============================================================================
export const BusinessDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const business = businesses.find(b => b.id === parseInt(id)) || businesses[0];
  
  const [activeTab, setActiveTab] = useState('about');
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-80 bg-gray-900">
        <img 
          src={business.image} 
          alt={business.name}
          className="w-full h-full object-cover opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-4xl font-bold mb-2">{business.name}</h1>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i}
                    size={18}
                    className={i < Math.floor(business.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-400'}
                  />
                ))}
                <span className="ml-2 font-semibold">{business.rating}</span>
                <span className="text-gray-300">({business.reviews} reviews)</span>
              </div>
              <span className="text-gray-300">•</span>
              <span>{business.category}</span>
              {business.verified && (
                <>
                  <span className="text-gray-300">•</span>
                  <span className="flex items-center gap-1">
                    <CheckCircle size={16} className="text-green-400" />
                    Claimed
                  </span>
                </>
              )}
            </div>
            <p className="mt-2 text-gray-300">{business.location}</p>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Action Buttons */}
            <div className="bg-white rounded-lg shadow-card p-4 mb-6 flex flex-wrap gap-3">
              <Button onClick={() => navigate(`/business/${id}/review`)}>
                Write a review
              </Button>
              <Button variant="outline" onClick={() => console.log('Add photos')}>
                Add photos/videos
              </Button>
              <Button variant="outline" onClick={() => console.log('Share')}>
                Share
              </Button>
              <Button variant="success" onClick={() => console.log('Order delivery')}>
                Order takeaway or delivery
              </Button>
            </div>
            
            {/* Verification Badge */}
            {business.verified && (
              <div className="bg-white rounded-lg shadow-card p-6 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <CheckCircle size={24} className="text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Verified License</h3>
                    <button className="text-sm text-blue-600 hover:underline">
                      See licensed information
                    </button>
                  </div>
                </div>
              </div>
            )}
            
            {/* Photos and Videos */}
            <div className="bg-white rounded-lg shadow-card p-6 mb-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Photos and videos</h3>
              <div className="mb-4">
                <button className="text-primary hover:underline font-medium">
                  See all 28 photos →
                </button>
              </div>
              <div className="grid grid-cols-3 gap-4">
                {[business.image, business.image, business.image].map((img, idx) => (
                  <img
                    key={idx}
                    src={img}
                    alt={`${business.name} ${idx + 1}`}
                    className="w-full h-32 object-cover rounded-lg cursor-pointer hover:opacity-80 transition-opacity"
                    onClick={() => console.log('View photo', idx)}
                  />
                ))}
              </div>
            </div>
            
            {/* Services Offered (if available) */}
            {business.services && (
              <div className="bg-white rounded-lg shadow-card p-6 mb-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Services Offered</h3>
                <div className="grid grid-cols-2 gap-4">
                  {business.services.map((service, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <CheckCircle size={18} className="text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{service}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {/* About the Business */}
            <div className="bg-white rounded-lg shadow-card p-6 mb-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">About the business</h3>
              <p className="text-gray-700">{business.description}</p>
            </div>
            
            {/* Location and Hours */}
            {business.hours && (
              <div className="bg-white rounded-lg shadow-card p-6 mb-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Location and Hours</h3>
                <div className="space-y-2">
                  {Object.entries(business.hours).map(([day, hours]) => (
                    <div key={day} className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="font-medium text-gray-900 capitalize">{day}</span>
                      <span className="text-gray-600">{hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {/* Amenities */}
            {business.amenities && (
              <div className="bg-white rounded-lg shadow-card p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Amenities and More</h3>
                <div className="space-y-2">
                  {business.amenities.map((amenity, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <CheckCircle size={16} className="text-green-600" />
                      <span className="text-gray-700">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          
          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Info */}
            <div className="bg-white rounded-lg shadow-card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact</h3>
              <div className="space-y-3">
                {business.phone && (
                  <div className="flex items-center gap-3 text-gray-700">
                    <Phone size={18} className="text-primary" />
                    <span>{business.phone}</span>
                  </div>
                )}
                {business.email && (
                  <div className="flex items-center gap-3 text-gray-700">
                    <Mail size={18} className="text-primary" />
                    <span className="break-all">{business.email}</span>
                  </div>
                )}
                {business.location && (
                  <div className="flex items-center gap-3 text-gray-700">
                    <MapPin size={18} className="text-primary" />
                    <span>{business.location}</span>
                  </div>
                )}
              </div>
              <Button fullWidth className="mt-4" onClick={() => console.log('Message business')}>
                Message the business
              </Button>
              <Button fullWidth variant="outline" className="mt-2" onClick={() => console.log('Suggest edit')}>
                Suggest an edit
              </Button>
            </div>
            
            {/* You might also like */}
            <div className="bg-white rounded-lg shadow-card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">You might also want to try:</h3>
              <div className="space-y-4">
                {businesses.slice(0, 2).map((biz) => (
                  <div 
                    key={biz.id}
                    className="flex gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors"
                    onClick={() => navigate(`/business/${biz.id}`)}
                  >
                    <img 
                      src={biz.image} 
                      alt={biz.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div>
                      <h4 className="font-semibold text-gray-900">{biz.name}</h4>
                      <p className="text-sm text-gray-600">{biz.category}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <Star size={12} className="fill-yellow-400 text-yellow-400" />
                        <span className="text-xs font-medium">{biz.rating}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


// Continued...

// ============================================================================
// CATEGORY PAGE (Restaurants, Spa, Cleaning, Auto Services)
// ============================================================================
export const CategoryPage = () => {
  const { categoryName } = useParams();
  const navigate = useNavigate();
  
  const categoryMap = {
    'restaurants': { title: 'Top 10 Best Restaurants Near Yaoundé', businesses: businesses.filter(b => b.category === 'Restaurants') },
    'spa': { title: 'Top 10 Spas in Yaoundé', businesses: businesses.filter(b => b.category === 'Beauty and Spa') },
    'cleaning': { title: 'Top 10 Cleaners in Yaoundé', businesses: businesses.filter(b => b.category === 'Cleaning') },
    'auto-services': { title: 'Top 10 Best Electricians Near Yaoundé', businesses: businesses.filter(b => b.category === 'Auto Services') }
  };
  
  const category = categoryMap[categoryName] || categoryMap['restaurants'];
  const [layout, setLayout] = useState('list');
  
  return (
    <div className="min-h-screen bg-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{category.title}</h1>
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-white rounded-full text-sm font-medium shadow-sm hover:shadow-md transition-shadow">
                All
              </button>
              <button className="px-4 py-2 bg-white rounded-full text-sm font-medium shadow-sm hover:shadow-md transition-shadow">
                Delivery
              </button>
              <button className="px-4 py-2 bg-white rounded-full text-sm font-medium shadow-sm hover:shadow-md transition-shadow">
                Open now
              </button>
              <button className="px-4 py-2 bg-white rounded-full text-sm font-medium shadow-sm hover:shadow-md transition-shadow">
                Reservations
              </button>
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mr-2">Sort By:</label>
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
              <option>Recommended</option>
              <option>Highest Rated</option>
              <option>Most Reviewed</option>
            </select>
          </div>
        </div>
        
        {/* Business List */}
        <div className="space-y-4">
          {category.businesses.map((business) => (
            <BusinessCard key={business.id} business={business} layout="list" />
          ))}
        </div>
        
        {/* Pagination */}
        <div className="flex justify-center items-center gap-2 mt-12">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((page) => (
            <button
              key={page}
              onClick={() => console.log('Go to page', page)}
              className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                page === 1
                  ? 'bg-primary text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {page}
            </button>
          ))}
          <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors">
            Next Page
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// USER PROFILE PAGE
// ============================================================================
export const UserProfilePage = () => {
  const { userId } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  
  const tabs = [
    { id: 'overview', label: 'Profile Overview' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'photos', label: 'Photos and Videos' },
    { id: 'friends', label: 'Friends' }
  ];
  
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-card overflow-hidden sticky top-24">
              {/* Profile Header */}
              <div className="bg-gradient-primary h-24"></div>
              <div className="px-6 pb-6">
                <div className="relative -mt-12 mb-4">
                  <img 
                    src={userProfile.avatar}
                    alt={userProfile.name}
                    className="w-24 h-24 rounded-full border-4 border-white object-cover"
                  />
                </div>
                <h2 className="text-xl font-bold text-gray-900 mb-1">{userProfile.name}</h2>
                <p className="text-sm text-gray-600 mb-3">{userProfile.location}</p>
                <div className="flex gap-2 mb-4">
                  <span className="px-3 py-1 bg-red-100 text-red-700 text-xs font-medium rounded-full">
                    {userProfile.badges[0]}
                  </span>
                </div>
                <Button fullWidth size="sm" onClick={() => console.log('Add friend')}>
                  Add Friend
                </Button>
              </div>
              
              {/* Navigation */}
              <nav className="border-t border-gray-200">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full px-6 py-3 text-left text-sm font-medium transition-colors ${
                      activeTab === tab.id
                        ? 'bg-primary-light text-white'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </nav>
            </div>
          </div>
          
          {/* Main Content */}
          <div className="lg:col-span-3">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Impact Section */}
                <div className="bg-white rounded-lg shadow-card p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Impact</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-4">Reviews reactions</h4>
                      <div className="space-y-2">
                        {Object.entries(userProfile.reviewReactions).map(([type, count]) => (
                          <div key={type} className="flex justify-between items-center">
                            <span className="text-gray-700 capitalize">{type}</span>
                            <span className="font-semibold text-gray-900">{count}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-4">Reviews reactions</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-700">Photos</span>
                          <span className="font-semibold text-gray-900">{userProfile.stats.photos}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-700">Friends</span>
                          <span className="font-semibold text-gray-900">{userProfile.stats.friends}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Compliments */}
                <div className="bg-white rounded-lg shadow-card p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Compliments</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {userProfile.compliments.map((comp, idx) => (
                      <div key={idx} className="bg-pink-50 rounded-lg p-4 text-center">
                        <p className="font-medium text-gray-900">{comp.type}</p>
                        <p className="text-2xl font-bold text-primary mt-2">{comp.count}</p>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Review Distribution */}
                <div className="bg-white rounded-lg shadow-card p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Review distribution</h3>
                  <div className="space-y-3">
                    {Object.entries(userProfile.reviewDistribution).reverse().map(([stars, count]) => (
                      <div key={stars} className="flex items-center gap-3">
                        <div className="flex items-center gap-1 w-20">
                          {[...Array(parseInt(stars))].map((_, i) => (
                            <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                        <div className="flex-1 bg-gray-200 rounded-full h-3 overflow-hidden">
                          <div 
                            className="bg-yellow-400 h-full"
                            style={{ width: `${(count / userProfile.stats.reviews) * 100}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium text-gray-700 w-12 text-right">{count}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* More about me */}
                <div className="bg-white rounded-lg shadow-card p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">More about me</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="font-semibold text-gray-900">Location</p>
                      <p className="text-gray-600">{userProfile.location}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">LocalLynk since</p>
                      <p className="text-gray-600">Jan, 2023</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            {activeTab === 'reviews' && (
              <div className="bg-white rounded-lg shadow-card p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Recent Reviews</h3>
                <div className="space-y-6">
                  {reviews.slice(0, 4).map((review) => (
                    <div key={review.id} className="border-b border-gray-200 pb-6 last:border-0">
                      <div className="flex items-start gap-4">
                        <img 
                          src={businesses[0].image}
                          alt="Business"
                          className="w-20 h-20 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900 mb-1">Bigstore Restau</h4>
                          <div className="flex items-center gap-2 mb-2">
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <Star 
                                  key={i}
                                  size={14}
                                  className={i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                                />
                              ))}
                            </div>
                            <span className="text-sm text-gray-500">{review.date}</span>
                          </div>
                          <p className="text-gray-700 mb-4">{review.text}</p>
                          <div className="flex gap-4 text-sm text-gray-600">
                            <button className="hover:text-primary">Helpful</button>
                            <button className="hover:text-primary">Thanks</button>
                            <button className="hover:text-primary">Love this</button>
                            <button className="hover:text-primary">Oh no</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Pagination */}
                <div className="flex justify-center items-center gap-2 mt-8">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((page) => (
                    <button
                      key={page}
                      onClick={() => console.log('Go to page', page)}
                      className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                        page === 1
                          ? 'bg-primary text-white'
                          : 'bg-white text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                </div>
              </div>
            )}
            
            {activeTab === 'photos' && (
              <div className="bg-white rounded-lg shadow-card p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Photos and Videos</h3>
                <div className="grid grid-cols-3 gap-4">
                  {[...Array(21)].map((_, idx) => (
                    <div key={idx} className="relative aspect-square rounded-lg overflow-hidden bg-gray-200 cursor-pointer hover:opacity-80 transition-opacity">
                      <img 
                        src={`https://images.unsplash.com/photo-${1546069901 + idx}-ba9599a7e63c?w=400`}
                        alt={`Photo ${idx + 1}`}
                        className="w-full h-full object-cover"
                        onClick={() => console.log('View photo', idx)}
                      />
                      <div className="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded">
                        StarBoy Eatery
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {activeTab === 'friends' && (
              <div className="bg-white rounded-lg shadow-card p-6">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900">Friends</h3>
                  <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-sm">
                    <option>Sort by: ✓</option>
                    <option>Name</option>
                    <option>Recently added</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  {[...Array(24)].map((_, idx) => (
                    <div key={idx} className="text-center">
                      <div className="w-24 h-24 mx-auto mb-3 rounded-full overflow-hidden bg-gray-200">
                        <img 
                          src={`https://i.pravatar.cc/150?img=${idx + 10}`}
                          alt={`Friend ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <h4 className="font-semibold text-gray-900 mb-1">Guy Stephane</h4>
                      <p className="text-sm text-gray-600">Bastos, Yaoundé</p>
                      <div className="flex items-center justify-center gap-2 text-xs text-gray-500 mt-1">
                        <span>👥 874</span>
                        <span>⭐ 76</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};


// ============================================================================
// REVIEW WRITING PAGE
// ============================================================================
export const ReviewWritingPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const business = businesses.find(b => b.id === parseInt(id)) || businesses[0];
  
  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [selectedAspects, setSelectedAspects] = useState([]);
  
  const aspects = ['Food', 'Service', 'Ambiance'];
  
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Review submitted:', { rating, reviewText, selectedAspects });
    navigate(`/business/${id}`);
  };
  
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-card p-8">
              <div className="flex items-center gap-4 mb-8">
                <img 
                  src={business.image}
                  alt={business.name}
                  className="w-20 h-20 rounded-lg object-cover"
                />
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{business.name}</h2>
                  <p className="text-gray-600">{business.location}</p>
                </div>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Rating */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">How would you rate your experience?</h3>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className="focus:outline-none"
                      >
                        <Star 
                          size={40}
                          className={star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                        />
                      </button>
                    ))}
                  </div>
                  {rating > 0 && (
                    <p className="text-sm text-gray-600 mt-2">
                      {rating === 5 ? 'Select your rating' : `${rating} stars`}
                    </p>
                  )}
                </div>
                
                {/* Review Text */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Tell us about your experience</h3>
                  <p className="text-sm text-gray-600 mb-3">A few things to consider in your review</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {aspects.map((aspect) => (
                      <button
                        key={aspect}
                        type="button"
                        onClick={() => {
                          if (selectedAspects.includes(aspect)) {
                            setSelectedAspects(selectedAspects.filter(a => a !== aspect));
                          } else {
                            setSelectedAspects([...selectedAspects, aspect]);
                          }
                        }}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                          selectedAspects.includes(aspect)
                            ? 'bg-primary text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {aspect}
                      </button>
                    ))}
                  </div>
                  <textarea
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    placeholder="Start your review"
                    rows={8}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                    required
                  />
                  <p className="text-sm text-gray-500 mt-2">
                    Reviews need to be at least 85 characters.
                  </p>
                </div>
                
                {/* Photo Upload */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Add photos and videos</h3>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer">
                    <Camera size={48} className="mx-auto text-gray-400 mb-3" />
                    <p className="text-gray-600">Drop photos/videos here or click to browse</p>
                  </div>
                </div>
                
                {/* Submit Button */}
                <Button type="submit" fullWidth size="lg">
                  Post Review
                </Button>
              </form>
            </div>
          </div>
          
          {/* Sidebar - Recent Reviews */}
          <div>
            <div className="bg-white rounded-lg shadow-card p-6 sticky top-24">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Reviews</h3>
              <div className="space-y-4">
                {reviews.slice(0, 2).map((review) => (
                  <div key={review.id} className="border-b border-gray-200 pb-4 last:border-0">
                    <div className="flex items-center gap-2 mb-2">
                      <img 
                        src={review.avatar}
                        alt={review.user}
                        className="w-8 h-8 rounded-full"
                      />
                      <div>
                        <p className="font-semibold text-sm text-gray-900">{review.user}</p>
                        <p className="text-xs text-gray-500">{review.date}</p>
                      </div>
                    </div>
                    <div className="flex mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i}
                          size={12}
                          className={i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                        />
                      ))}
                    </div>
                    <p className="text-sm text-gray-700">{review.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// ADMIN DASHBOARD
// ============================================================================
export const AdminDashboard = () => {
  const [activeSection, setActiveSection] = useState('dashboard');
  
  return (
    <div className="min-h-screen bg-pink-50">
      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-white shadow-lg min-h-screen sticky top-0">
          <div className="p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Admin Dashboard</h2>
            <nav className="space-y-2">
              {['Dashboard', 'Users', 'Products', 'Reviews', 'Analytics'].map((item) => (
                <button
                  key={item}
                  onClick={() => setActiveSection(item.toLowerCase())}
                  className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-colors ${
                    activeSection === item.toLowerCase()
                      ? 'bg-primary text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {item}
                </button>
              ))}
            </nav>
          </div>
        </div>
        
        {/* Main Content */}
        <div className="flex-1 p-8">
          {/* Header */}
          <div className="bg-white rounded-lg shadow-card p-6 mb-8 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img 
                src="https://i.pravatar.cc/150?img=33"
                alt="Admin"
                className="w-16 h-16 rounded-full"
              />
              <div>
                <h3 className="text-xl font-bold text-gray-900">Admin User</h3>
                <p className="text-gray-600">Full access to admin features and settings</p>
              </div>
            </div>
            <Button onClick={() => console.log('Edit profile')}>
              Edit Profile
            </Button>
          </div>
          
          {/* Content Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Recent Activities */}
            <div className="bg-white rounded-lg shadow-card p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Activities</h3>
              <p className="text-gray-600 text-sm mb-6">Tasks for Admin</p>
              <div className="space-y-4">
                {adminActivities.map((activity) => (
                  <div key={activity.id} className="flex items-start gap-3 p-4 bg-pink-50 rounded-lg">
                    <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Bell size={20} className="text-yellow-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">{activity.title}</h4>
                      <p className="text-sm text-gray-600 mb-1">{activity.description}</p>
                      <p className="text-xs text-gray-500">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Admin Actions */}
            <div className="bg-white rounded-lg shadow-card p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-6">Admin Actions</h3>
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => console.log('Delete business')}
                  className="p-6 bg-red-50 hover:bg-red-100 rounded-lg transition-colors text-center"
                >
                  <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-3">
                    <X size={24} className="text-white" />
                  </div>
                  <p className="font-semibold text-gray-900">Delete Business</p>
                </button>
                
                <button 
                  onClick={() => console.log('Suspend account')}
                  className="p-6 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors text-center"
                >
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-3">
                    <User size={24} className="text-white" />
                  </div>
                  <p className="font-semibold text-gray-900">Suspend Account</p>
                </button>
                
                <button 
                  onClick={() => console.log('Delete comment')}
                  className="p-6 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors text-center"
                >
                  <div className="w-12 h-12 bg-gray-500 rounded-full flex items-center justify-center mx-auto mb-3">
                    <MessageCircle size={24} className="text-white" />
                  </div>
                  <p className="font-semibold text-gray-900">Delete Comment</p>
                </button>
                
                <button 
                  onClick={() => console.log('Approve business account')}
                  className="p-6 bg-green-50 hover:bg-green-100 rounded-lg transition-colors text-center"
                >
                  <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-3">
                    <CheckCircle size={24} className="text-white" />
                  </div>
                  <p className="font-semibold text-gray-900">Approve Business Account</p>
                </button>
                
                <button 
                  onClick={() => console.log('Monitor system performance')}
                  className="col-span-2 p-6 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors text-center"
                >
                  <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Search size={24} className="text-white" />
                  </div>
                  <p className="font-semibold text-gray-900">Monitor System Performance</p>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// BUSINESS OWNER DASHBOARD
// ============================================================================
export const BusinessOwnerDashboard = () => {
  const [activeTab, setActiveTab] = useState('images');
  
  const tabs = [
    { id: 'images', label: 'Images' },
    { id: 'hours', label: 'Operation Hours' },
    { id: 'services', label: 'Services' },
    { id: 'contacts', label: 'Contacts' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'favorites', label: 'Favorites' },
    { id: 'verification', label: 'Verification' }
  ];
  
  return (
    <div className="min-h-screen bg-pink-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-card p-8 mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Manage Your Business Profile</h1>
          <p className="text-gray-600 mb-6">Update your business information</p>
          <div className="flex justify-center gap-4">
            <Button variant="outline" onClick={() => console.log('View analytics')}>
              View Analytics
            </Button>
            <Button onClick={() => console.log('Edit profile')}>
              Edit Profile
            </Button>
          </div>
        </div>
        
        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-card overflow-hidden">
          <div className="border-b border-gray-200">
            <nav className="flex overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-4 font-medium whitespace-nowrap transition-colors ${
                    activeTab === tab.id
                      ? 'border-b-2 border-primary text-primary'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
          
          <div className="p-8">
            {activeTab === 'images' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Uploaded Images</h2>
                  <Button onClick={() => console.log('Upload image')}>
                    <Plus size={20} className="mr-2" />
                    Upload Image
                  </Button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {menuItems.slice(0, 3).map((item, idx) => (
                    <div key={idx} className="bg-pink-50 rounded-lg overflow-hidden">
                      <img 
                        src={item.image}
                        alt={`Image ${idx + 1}`}
                        className="w-full h-48 object-cover"
                      />
                      <div className="p-4">
                        <p className="font-semibold text-gray-900 mb-1">Image {idx + 1}</p>
                        <p className="text-sm text-gray-600">Uploaded on 25 Jan 2023</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {activeTab === 'hours' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Operation Hours</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-pink-50 rounded-lg p-6 flex items-center gap-4">
                    <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
                      <Clock size={32} className="text-red-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">Monday - Friday</h3>
                      <p className="text-gray-700">9:00 AM - 6:00 PM</p>
                    </div>
                  </div>
                  <div className="bg-pink-50 rounded-lg p-6 flex items-center gap-4">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                      <Clock size={32} className="text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">Saturday</h3>
                      <p className="text-gray-700">10:00 AM - 4:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            {activeTab === 'services' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Services Offered</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-pink-50 rounded-lg p-6">
                    <h3 className="font-bold text-gray-900 mb-2">Catering Services</h3>
                    <p className="text-gray-700">Available for events and parties</p>
                    <Button variant="outline" size="sm" className="mt-4" onClick={() => console.log('Edit service')}>
                      Update
                    </Button>
                  </div>
                  <div className="bg-pink-50 rounded-lg p-6">
                    <h3 className="font-bold text-gray-900 mb-2">Private Dining</h3>
                    <p className="text-gray-700">Book for special occasions</p>
                    <Button variant="outline" size="sm" className="mt-4" onClick={() => console.log('Edit service')}>
                      Update
                    </Button>
                  </div>
                </div>
              </div>
            )}
            
            {activeTab === 'contacts' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h2>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Phone size={20} className="text-primary" />
                    <span className="text-gray-700">+1 555-123-4567</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail size={20} className="text-primary" />
                    <span className="text-gray-700">info@yourbusiness.com</span>
                  </div>
                </div>
              </div>
            )}
            
            {activeTab === 'reviews' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Customer Feedback</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {reviews.slice(0, 2).map((review) => (
                    <div key={review.id} className="bg-pink-50 rounded-lg p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <img 
                          src={review.avatar}
                          alt={review.user}
                          className="w-10 h-10 rounded-full"
                        />
                        <div>
                          <p className="font-semibold text-gray-900">{review.user}</p>
                          <p className="text-sm text-gray-600">{review.date}</p>
                        </div>
                      </div>
                      <div className="flex mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i}
                            size={16}
                            className={i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                          />
                        ))}
                      </div>
                      <p className="text-gray-700">{review.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {activeTab === 'favorites' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Favorites</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[1, 2].map((idx) => (
                    <div key={idx} className="bg-pink-50 rounded-lg p-6 text-center">
                      <Heart size={48} className="mx-auto text-red-500 mb-4" />
                      <h3 className="font-bold text-gray-900 mb-2">User {idx}</h3>
                      <p className="text-gray-700 mb-4">Favorited your business as a favorite</p>
                      <Button variant="outline" size="sm" onClick={() => console.log('View user')}>
                        View Profile
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {activeTab === 'verification' && (
              <div className="text-center py-12">
                <div className="w-24 h-24 bg-gray-900 rounded-lg mx-auto mb-6 flex items-center justify-center">
                  <img 
                    src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&h=200&fit=crop"
                    alt="Business"
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Business</h2>
                <p className="text-gray-600 mb-6">
                  Claim your business page to<br />
                  access on LocalLynk
                </p>
                <div className="flex justify-center gap-4">
                  <Button onClick={() => console.log('Request verification')}>
                    Request Verification
                  </Button>
                  <Button variant="outline" onClick={() => console.log('Claim business')}>
                    Claim Business
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// PROJECTS PAGE
// ============================================================================
export const ProjectsPage = () => {
  const navigate = useNavigate();
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white py-8 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Abanji's Projects</h1>
          <p className="text-gray-600">Hire a local professional today</p>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Service Categories */}
        <div className="mb-8">
          <div className="flex overflow-x-auto gap-4 pb-4">
            {serviceCategories.map((service) => (
              <button
                key={service}
                onClick={() => console.log('Category selected:', service)}
                className="px-6 py-3 bg-white rounded-lg border border-gray-200 hover:border-primary transition-colors whitespace-nowrap font-medium text-gray-700 hover:text-primary"
              >
                {service}
              </button>
            ))}
            <button className="px-6 py-3 bg-white rounded-lg border border-gray-200 hover:border-primary transition-colors whitespace-nowrap font-medium text-gray-700 hover:text-primary">
              More...
            </button>
          </div>
        </div>
        
        {/* Active Projects */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">What else do you have to do?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {['Home Cleaning', 'Carpenter', 'Yard Cleaners'].map((project) => (
              <div key={project} className="bg-white rounded-lg shadow-card p-6">
                <h3 className="font-semibold text-gray-900 mb-4">{project}</h3>
                <div className="flex gap-3">
                  <Button size="sm" onClick={() => console.log('Start project:', project)}>
                    Start Project
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => console.log('Add to plan:', project)}>
                    Add to plan
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Project Ideas */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">What else do you have to do?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {projects.map((project) => (
              <div 
                key={project.id}
                className="bg-white rounded-lg shadow-card overflow-hidden cursor-pointer hover:shadow-card-hover transition-shadow"
                onClick={() => console.log('Project clicked:', project.title)}
              >
                <img 
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">{project.title}</h3>
                  <button className="text-sm text-primary hover:underline font-medium">
                    {project.description}
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          {/* More project suggestions (Grid with same images) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, idx) => (
              <div 
                key={idx}
                className="bg-white rounded-lg shadow-card overflow-hidden cursor-pointer hover:shadow-card-hover transition-shadow"
                onClick={() => console.log('Project clicked:', idx)}
              >
                <img 
                  src={`https://images.unsplash.com/photo-${1556912172 + idx}-45b7abe8b7e1?w=400`}
                  alt={`Project ${idx + 1}`}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">
                    {['Transform the look of your room', 'Get a clutter-free space', 'Get ahead of leaks with an inspection', 'Keep your trees happy and healthy', 'Clean out your gutter and downspout', 'Make your home stellar', 'Breathe easier by getting carpets cleaned', 'Avoid any unwanted guests this season'][idx]}
                  </h3>
                  <button className="text-sm text-primary hover:underline font-medium">
                    {['Find painters', 'Find home organizers', 'Find roofers', 'Find tree services', 'Find gutter experts', 'Find electricians', 'Find carpet cleaners', 'Find pest controllers'][idx]}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// GUARANTEE PAGE
// ============================================================================
export const GuaranteePage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-red-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block mb-6">
            <MapPin size={64} className="mx-auto" />
          </div>
          <div className="inline-block bg-white text-gray-900 px-6 py-2 rounded-full font-semibold mb-6">
            LocalLynk Guaranteed
          </div>
          <h1 className="text-5xl font-bold mb-4">Hire Pros Backed by us</h1>
          <Button size="lg" variant="secondary" onClick={() => console.log('Get started')}>
            Get started
          </Button>
        </div>
      </div>
      
      {/* Coverage Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">We've got you covered</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {guaranteeFeatures.map((feature, idx) => (
            <div key={idx} className="bg-white rounded-lg shadow-card p-8 text-center">
              <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
              <p className="text-gray-700">{feature.description}</p>
            </div>
          ))}
        </div>
        
        {/* Call to Action */}
        <div className="bg-white rounded-lg shadow-card p-12 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Start your next project with<br />
            LocalLynk Guaranteed Coverage
          </h2>
          
          <div className="max-w-2xl mx-auto space-y-8">
            <div className="bg-gray-50 rounded-lg p-8 flex items-center gap-6">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <CheckCircle size={40} className="text-blue-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Look for Pros with verified badges</h3>
              </div>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-8 text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Hire the business through Request a Quote or LocalLynk Assistant.
              </h3>
            </div>
          </div>
        </div>
        
        {/* Popular Services */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Start your next project with<br />
            some popular services
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
            {serviceCategories.slice(0, 10).map((service) => (
              <button
                key={service}
                onClick={() => console.log('Service selected:', service)}
                className="text-primary hover:underline font-medium text-left"
              >
                {service}
              </button>
            ))}
          </div>
          
          <div className="text-center">
            <Button variant="outline" onClick={() => console.log('View more')}>
              more
            </Button>
          </div>
        </div>
        
        {/* FAQ Section */}
        <div className="bg-gray-900 text-white rounded-lg p-12 text-center">
          <MapPin size={64} className="mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-4">Have Questions?</h2>
          <p className="text-gray-300 mb-6">
            Browse the FAQ page for more information, including how to request a refund.
          </p>
          <Button variant="secondary" onClick={() => console.log('Get more info')}>
            Get more info
          </Button>
          
          <p className="mt-8 text-sm text-gray-400">
            Interested in becoming a LocalLynk Guaranteed Business?{' '}
            <button className="text-blue-400 hover:underline">Learn more.</button>
          </p>
        </div>
      </div>
    </div>
  );
};









