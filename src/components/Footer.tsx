import { Link } from 'react-router-dom';
import { Rabbit, Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-bunny-pink/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <div className="bg-bunny-pink p-2 rounded-full">
                <Rabbit className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-bunny-pink tracking-tight">
                Bunnyland<span className="text-bunny-blue">Playway</span>
              </span>
            </Link>
            <p className="text-gray-600 leading-relaxed text-lg">
              Nurturing young minds through play and discovery. Join our family today and watch your child flourish!
            </p>
            <div className="flex space-x-4">
              {[Facebook, Instagram, Twitter].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="bg-white p-3 rounded-full text-bunny-pink shadow-sm hover:bg-bunny-pink hover:text-white transition-all transform hover:-translate-y-1"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-gray-800">Quick Links</h3>
            <ul className="space-y-4">
              {['About Us', 'Programs', 'Gallery', 'Contact', 'Enroll Now'].map((link) => (
                <li key={link}>
                  <Link
                    to={link === 'Enroll Now' ? '/contact' : `/${link.toLowerCase().replace(' ', '-')}`}
                    className="text-gray-600 hover:text-bunny-pink transition-colors flex items-center group"
                  >
                    <span className="w-2 h-2 bg-bunny-blue rounded-full mr-3 group-hover:w-4 transition-all" />
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-gray-800">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-gray-600">
                <MapPin className="h-6 w-6 text-bunny-pink flex-shrink-0 mt-1" />
                <span>123 Bunny Lane, Playful District, New Delhi, India</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-600">
                <Phone className="h-6 w-6 text-bunny-pink flex-shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-600">
                <Mail className="h-6 w-6 text-bunny-pink flex-shrink-0" />
                <span>hello@bunnyland.edu</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-gray-800">Newsletter</h3>
            <p className="text-gray-600">Get updates on our latest activities and events.</p>
            <form className="flex flex-col space-y-3">
              <input
                type="email"
                placeholder="Your email address"
                className="bg-white px-4 py-3 rounded-2xl border border-bunny-pink/20 focus:outline-none focus:ring-2 focus:ring-bunny-pink/50 transition-all"
              />
              <button
                type="submit"
                className="bg-bunny-pink text-white px-6 py-3 rounded-2xl font-bold hover:bg-bunny-pink/90 transition-all shadow-lg shadow-bunny-pink/20"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-bunny-pink/10 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} Bunnyland Playway School. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
