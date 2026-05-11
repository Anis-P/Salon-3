import { Link } from 'react-router-dom';
import { Scissors, Phone, Mail, MapPin, Instagram, Facebook, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-[#c8a456]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-[#c8a456] to-[#a07c2e] rounded-lg flex items-center justify-center">
                <Scissors className="w-5 h-5 text-[#0a0a0a] rotate-[-45deg]" />
              </div>
              <div>
                <span className="text-xl font-['Playfair_Display'] font-bold text-white">SALON</span>
                <span className="text-xl font-['Playfair_Display'] font-bold text-[#c8a456]"> ONLY</span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Premium men's grooming salon offering world-class haircuts, beard styling, and grooming services in Maharashtra.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#c8a456] hover:border-[#c8a456]/30 transition-all duration-300">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#c8a456] hover:border-[#c8a456]/30 transition-all duration-300">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#c8a456] hover:border-[#c8a456]/30 transition-all duration-300">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[#c8a456] font-['Playfair_Display'] text-lg font-bold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {['Home', 'About', 'Services', 'Gallery', 'Contact'].map((link) => (
                <li key={link}>
                  <Link to={link === 'Home' ? '/' : `/${link.toLowerCase()}`} className="text-gray-400 text-sm hover:text-[#c8a456] transition-colors duration-300 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#c8a456]/50 rounded-full" />
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-[#c8a456] font-['Playfair_Display'] text-lg font-bold mb-6">Our Services</h3>
            <ul className="space-y-3">
              {['Haircut & Styling', 'Beard Grooming', 'Hair Color', 'Facial Treatment', 'Head Massage', 'Hair Spa'].map((service) => (
                <li key={service}>
                  <Link to="/services" className="text-gray-400 text-sm hover:text-[#c8a456] transition-colors duration-300 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#c8a456]/50 rounded-full" />
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[#c8a456] font-['Playfair_Display'] text-lg font-bold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#c8a456] mt-0.5 flex-shrink-0" />
                <span className="text-gray-400 text-sm">123, Maharashtra, India</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#c8a456] mt-0.5 flex-shrink-0" />
                <span className="text-gray-400 text-sm">1234567890</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#c8a456] mt-0.5 flex-shrink-0" />
                <span className="text-gray-400 text-sm">noemail@gmail.com</span>
              </li>
            </ul>
            <div className="mt-6 p-4 bg-[#c8a456]/5 border border-[#c8a456]/10 rounded-lg">
              <p className="text-[#c8a456] text-xs font-semibold uppercase tracking-wider mb-1">Working Hours</p>
              <p className="text-gray-400 text-sm">Mon - Sat: 9:00 AM - 9:00 PM</p>
              <p className="text-gray-400 text-sm">Sunday: 10:00 AM - 6:00 PM</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm text-center sm:text-left">
            © 2024 Salon Only. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm text-center sm:text-right">
            Build and Developed by <strong className="text-[#c8a456] font-bold">Besto Solutions</strong>
          </p>
        </div>
      </div>
    </footer>
  );
}