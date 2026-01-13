import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, Youtube, ArrowRight } from 'lucide-react';
import { schoolData } from '../../lib/data';
import { Button } from '../ui/button';

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-200 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Column 1: About */}
          <div>
            <h3 className="text-xl font-bold text-white mb-6">International Public School</h3>
            <p className="text-slate-400 mb-6 leading-relaxed">
              Nurturing tomorrow's leaders with academic excellence and character development in the heart of West Champaran.
            </p>
            <div className="flex gap-4">
              <a href={schoolData.social.facebook} className="bg-slate-800 p-2 rounded-full hover:bg-primary transition-colors">
                <Facebook size={20} />
              </a>
              <a href={schoolData.social.instagram} className="bg-slate-800 p-2 rounded-full hover:bg-pink-600 transition-colors">
                <Instagram size={20} />
              </a>
              <a href={schoolData.social.youtube} className="bg-slate-800 p-2 rounded-full hover:bg-red-600 transition-colors">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {['About Us', 'Academics', 'Admissions', 'Facilities', 'Gallery', 'Contact'].map((link) => (
                <li key={link}>
                  <Link 
                    to={`/${link.toLowerCase().replace(' ', '-')}`}
                    className="flex items-center gap-2 hover:text-primary transition-colors"
                  >
                    <ArrowRight size={14} className="text-primary" />
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-primary shrink-0 mt-1" size={20} />
                <span>{schoolData.location}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-primary shrink-0" size={20} />
                <a href={`tel:${schoolData.phone}`} className="hover:text-white transition-colors">
                  {schoolData.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-primary shrink-0" size={20} />
                <a href={`mailto:${schoolData.email}`} className="hover:text-white transition-colors">
                  {schoolData.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6">Stay Updated</h3>
            <p className="text-slate-400 mb-4">Subscribe to our newsletter for the latest updates and news.</p>
            <form className="space-y-2">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded focus:outline-none focus:border-primary text-white"
              />
              <Button className="w-full bg-primary hover:bg-blue-700 text-white">
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p>© 2025 International Public School. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
