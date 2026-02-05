import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';
import HomePage from './pages/HomePage';
import {
  LoginPage,
  SignUpPage,
  BusinessDetailPage,
  CategoryPage,
  UserProfilePage,
  ReviewWritingPage,
  AdminDashboard,
  BusinessOwnerDashboard,
  ProjectsPage,
  GuaranteePage
} from './pages/AllPages';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar isAuthenticated={isAuthenticated} />
        
        <main className="flex-1">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignUpPage />} />
            
            {/* Business Routes */}
            <Route path="/business/:id" element={<BusinessDetailPage />} />
            <Route path="/business/:id/review" element={<ReviewWritingPage />} />
            
            {/* Category Routes */}
            <Route path="/category/:categoryName" element={<CategoryPage />} />
            <Route path="/restaurants" element={<CategoryPage />} />
            <Route path="/spa" element={<CategoryPage />} />
            <Route path="/cleaning" element={<CategoryPage />} />
            <Route path="/auto-services" element={<CategoryPage />} />
            <Route path="/home-services" element={<CategoryPage />} />
            
            {/* User Profile Routes */}
            <Route path="/profile" element={<UserProfilePage />} />
            <Route path="/profile/:userId" element={<UserProfilePage />} />
            <Route path="/profile/:userId/reviews" element={<UserProfilePage />} />
            <Route path="/profile/:userId/photos" element={<UserProfilePage />} />
            <Route path="/profile/:userId/friends" element={<UserProfilePage />} />
            
            {/* Dashboard Routes */}
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/business-owner" element={<BusinessOwnerDashboard />} />
            
            {/* Other Pages */}
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/guarantee" element={<GuaranteePage />} />
            
            {/* Search Results */}
            <Route path="/search" element={<CategoryPage />} />
            
            {/* 404 - Not Found */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </Router>
  );
}

// 404 Not Found Page
const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
        <p className="text-xl text-gray-600 mb-8">Page not found</p>
        <a href="/" className="text-primary hover:underline font-medium">
          Go back to home
        </a>
      </div>
    </div>
  );
};

export default App;
