import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';

const Footer = () => {
  const footerSections = [
    {
      title: 'About',
      links: [
        { label: 'About LocalLynk', path: '/about' },
        { label: 'Trust and Safety', path: '/trust-safety' },
        { label: 'Content Guidelines', path: '/guidelines' },
        { label: 'Privacy policy', path: '/privacy' },
        { label: 'Ad choices', path: '/ad-choices' },
        { label: 'Terms of Service', path: '/terms' }
      ]
    },
    {
      title: 'Discover',
      links: [
        { label: 'Events', path: '/events' },
        { label: 'Collections', path: '/collections' },
        { label: 'Blogs', path: '/blog' },
        { label: 'Support', path: '/support' },
        { label: 'LocalLynk Mobile', path: '/mobile' },
        { label: 'Talk', path: '/talk' }
      ]
    },
    {
      title: 'LocalLynk for business',
      links: [
        { label: 'Business Owner login', path: '/business/login' },
        { label: 'Business Owner Signup', path: '/business/signup' },
        { label: 'Claim your business page', path: '/business/claim' },
        { label: 'Advertise on LocalLynk', path: '/advertise' },
        { label: 'Business Support', path: '/business/support' },
        { label: 'Data for B2B', path: '/b2b' },
        { label: 'Data for B2C', path: '/b2c' }
      ]
    },
    {
      title: 'Languages',
      links: [
        { label: 'English', path: '#' },
        { label: 'Français', path: '#' }
      ]
    }
  ];
  
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="font-semibold text-gray-900 mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="text-sm text-gray-600 hover:text-primary transition-colors"
                      onClick={() => console.log('Footer link clicked:', link.label)}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
                <MapPin size={14} className="text-white" />
              </div>
              <span className="text-sm text-gray-600">
                Copyright © 2024 LocalLynk Inc.
              </span>
            </div>
            
            <div className="flex items-center gap-6 text-sm text-gray-600">
              <Link to="/terms" className="hover:text-primary transition-colors">
                Terms of Use
              </Link>
              <Link to="/privacy" className="hover:text-primary transition-colors">
                Privacy Policy
              </Link>
              <span>Cameroon and related marks are registered trademarks of Yelp</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
