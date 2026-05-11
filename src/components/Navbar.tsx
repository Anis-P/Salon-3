import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Scissors } from 'lucide-react';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { setIsOpen(false); }, [location]);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'bg-[#0a0a0a]/95 backdrop-blur-xl shadow-2xl shadow-black/50 border-b border-[#c8a456]/10' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-[#c8a456] to-[#a07c2e] rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Scissors className="w-5 h-5 text-[#0a0a0a] rotate-[-45deg]" />
            </div>
            <div>
              <span className="text-2xl font-['Playfair_Display'] font-bold tracking-wide text-white">SALON</span>
              <span className="text-2xl font-['Playfair_Display'] font-bold tracking-wide text-[#c8a456]"> ONLY</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium tracking-wider uppercase transition-all duration-300 ${
                  location.pathname === link.path
                    ? 'text-[#c8a456] bg-[#c8a456]/10'
                    : 'text-gray-300 hover:text-[#c8a456] hover:bg-white/5'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              className="ml-4 px-6 py-2.5 bg-gradient-to-r from-[#c8a456] to-[#a07c2e] text-[#0a0a0a] font-bold text-sm tracking-wider uppercase rounded-lg hover:shadow-lg hover:shadow-[#c8a456]/25 hover:scale-105 transition-all duration-300"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-gray-300 hover:text-[#c8a456] transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden transition-all duration-500 overflow-hidden ${
        isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="bg-[#0a0a0a]/98 backdrop-blur-xl border-t border-[#c8a456]/10 px-4 py-6 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`block px-4 py-3 rounded-lg text-sm font-medium tracking-wider uppercase transition-all duration-300 ${
                location.pathname === link.path
                  ? 'text-[#c8a456] bg-[#c8a456]/10'
                  : 'text-gray-300 hover:text-[#c8a456] hover:bg-white/5'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/contact"
            className="block text-center mt-4 px-6 py-3 bg-gradient-to-r from-[#c8a456] to-[#a07c2e] text-[#0a0a0a] font-bold text-sm tracking-wider uppercase rounded-lg"
          >
            Book Now
          </Link>
        </div>
      </div>
    </nav>
  );
}