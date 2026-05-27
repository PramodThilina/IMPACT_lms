import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../assets/logo main.png';

const impactBlue = "#1849DA";

export function Navbar() {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path: string, isMobile: boolean = false) => {
    if (isMobile) {
      return location.pathname === path ? `text-[${impactBlue}]` : "text-gray-600 hover:text-[#1849DA]";
    }
    return location.pathname === path
      ? `text-[${impactBlue}] border-b-2 border-[${impactBlue}] font-semibold`
      : `text-gray-700 hover:text-[${impactBlue}] hover:border-b-2 hover:border-opacity-50 hover:border-[${impactBlue}]`;
  };

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <nav className="bg-white shadow-md relative z-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <Link to="/" className="flex items-center" onClick={closeMobileMenu}>
            <img src={logo} alt="Impact English Academy" className="h-10 w-auto" />
          </Link>

          {/* Desktop */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex items-center h-full divide-x divide-gray-200">
              <Link to="/" className={`py-6 px-7 text-sm uppercase tracking-wider ${isActive('/')} transition-all duration-300 border-transparent`}>
                Home
              </Link>
              <Link to="/about" className={`py-6 px-7 text-sm uppercase tracking-wider ${isActive('/about')} transition-all duration-300 border-transparent`}>
                About
              </Link>
              <Link to="/courses" className={`py-6 px-7 text-sm uppercase tracking-wider ${isActive('/courses')} transition-all duration-300 border-transparent`}>
                Courses
              </Link>
              <Link to="/contact" className={`py-6 px-7 text-sm uppercase tracking-wider ${isActive('/contact')} transition-all duration-300 border-transparent`}>
                Contact
              </Link>
            </div>
            <a
              href="https://impacters.edfoci.com/"
              target="_blank"
              rel="noreferrer"
              className="bg-[#002147] text-white px-5 py-2.5 rounded-lg font-medium shadow-md hover:bg-opacity-90 transition-all duration-300 whitespace-nowrap"
            >
              Login
            </a>
          </div>

          {/* Mobile toggle */}
          <div className="md:hidden flex items-center">
            <button
              className={`text-gray-600 hover:text-[${impactBlue}] transition-colors`}
              onClick={toggleMobileMenu}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute top-20 inset-x-0 bg-white shadow-lg"
          >
            <div className="px-4 py-6 space-y-4">
              <Link to="/" className={`block ${isActive('/', true)} text-lg font-medium`} onClick={closeMobileMenu}>Home</Link>
              <Link to="/about" className={`block ${isActive('/about', true)} text-lg font-medium`} onClick={closeMobileMenu}>About</Link>
              <Link to="/courses" className={`block ${isActive('/courses', true)} text-lg font-medium`} onClick={closeMobileMenu}>Courses</Link>
              <Link to="/contact" className={`block ${isActive('/contact', true)} text-lg font-medium`} onClick={closeMobileMenu}>Contact</Link>
              <a
                href="https://impacters.edfoci.com/"
                target="_blank"
                rel="noreferrer"
                className="block w-full bg-[#002147] text-white px-4 py-2 rounded-md hover:bg-opacity-90 text-center text-lg font-medium"
                onClick={closeMobileMenu}
              >
                Login
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
