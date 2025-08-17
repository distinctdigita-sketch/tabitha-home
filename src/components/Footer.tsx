import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Phone, Mail, MapPin, Facebook, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-teal-800 text-white">
      <div className="container mx-auto px-4 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo and Mission */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold">Tabitha Home</h3>
                <p className="text-sm text-teal-200">Hope for Children</p>
              </div>
            </div>
            <p className="text-teal-200 text-sm mb-4">
              Empowering vulnerable children in Nigeria through education, healthcare, 
              and community support programs.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://web.facebook.com/tabithahomeng"
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-200 hover:text-white transition-colors duration-200"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/tabitha_home"
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-200 hover:text-white transition-colors duration-200"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://www.youtube.com/@tabithahome1"
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-200 hover:text-white transition-colors duration-200"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { name: 'About Us', path: '/about' },
                { name: 'Programs', path: '/programs' },
                { name: 'Impact', path: '/impact' },
                { name: 'Testimonials', path: '/testimonials' },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-teal-200 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get Involved */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Get Involved</h4>
            <ul className="space-y-2">
              {[
                { name: 'Sponsor a Child', path: '/sponsor-child' },
                { name: 'Donate', path: '/donate' },
                { name: 'Volunteer', path: '/volunteer' },
                { name: 'Events', path: '/events' },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-teal-200 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-orange-400" />
                <span className="text-teal-200 text-sm">09061751817</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-orange-400" />
                <span className="text-teal-200 text-sm">info@tabithahome.org</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-orange-400 mt-0.5" />
                <span className="text-teal-200 text-sm">Lagos, Nigeria</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-teal-700 mt-8 pt-8 text-center">
          <p className="text-teal-200 text-sm">
            © 2024 Tabitha Home. All rights reserved. Built with ❤️ for vulnerable children.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;