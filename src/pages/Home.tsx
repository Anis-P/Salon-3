import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Clock, Users, Award, Scissors, Sparkles, Shield } from 'lucide-react';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7 }
};

const stagger = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 }
};

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/1805600/pexels-photo-1805600.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Barber"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/90 to-[#0a0a0a]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#c8a456]/10 border border-[#c8a456]/20 rounded-full mb-8"
            >
              <Sparkles className="w-4 h-4 text-[#c8a456]" />
              <span className="text-[#c8a456] text-sm font-semibold tracking-wider uppercase">Premium Men's Grooming</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-['Playfair_Display'] font-bold leading-tight mb-6"
            >
              Where Style
              <span className="block text-[#c8a456]">Meets Precision</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="text-gray-400 text-lg sm:text-xl leading-relaxed mb-10 max-w-lg"
            >
              Experience the finest men's grooming services. From classic haircuts to modern styles, we craft your perfect look with expert precision.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-[#c8a456] to-[#a07c2e] text-[#0a0a0a] font-bold text-sm tracking-wider uppercase rounded-lg hover:shadow-2xl hover:shadow-[#c8a456]/25 hover:scale-105 transition-all duration-300"
              >
                Book Appointment
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-[#c8a456]/30 text-[#c8a456] font-bold text-sm tracking-wider uppercase rounded-lg hover:bg-[#c8a456]/10 hover:border-[#c8a456]/50 transition-all duration-300"
              >
                Our Services
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-gray-500 text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-[#c8a456] to-transparent" />
        </div>
      </section>

      {/* Stats Bar */}
      <section className="relative bg-[#0f0f0f] border-y border-[#c8a456]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Users, value: '5000+', label: 'Happy Clients' },
              { icon: Award, value: '8+', label: 'Years Experience' },
              { icon: Scissors, value: '15+', label: 'Expert Barbers' },
              { icon: Star, value: '4.9', label: 'Rating' },
            ].map((stat, i) => (
              <motion.div key={i} {...stagger} transition={{ duration: 0.5, delay: i * 0.1 }} className="text-center">
                <stat.icon className="w-6 h-6 text-[#c8a456] mx-auto mb-3" />
                <div className="text-3xl sm:text-4xl font-['Playfair_Display'] font-bold text-white mb-1">{stat.value}</div>
                <div className="text-gray-400 text-sm tracking-wider uppercase">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeInUp} className="relative">
              <div className="relative rounded-2xl overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/3993256/pexels-photo-3993256.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Salon Interior"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/60 to-transparent" />
              </div>
              {/* Floating card */}
              <div className="absolute -bottom-6 -right-4 sm:right-8 bg-[#c8a456] text-[#0a0a0a] p-6 rounded-2xl shadow-2xl">
                <div className="text-4xl font-['Playfair_Display'] font-bold">8+</div>
                <div className="text-sm font-semibold uppercase tracking-wider">Years of Excellence</div>
              </div>
              {/* Decorative border */}
              <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-[#c8a456]/30 rounded-tl-2xl" />
            </motion.div>

            <motion.div {...fadeInUp} transition={{ duration: 0.7, delay: 0.2 }}>
              <span className="text-[#c8a456] text-sm font-semibold tracking-widest uppercase">About Us</span>
              <h2 className="text-4xl sm:text-5xl font-['Playfair_Display'] font-bold mt-4 mb-6">
                More Than Just a <span className="text-[#c8a456]">Haircut</span>
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-6">
                At Salon Only, we believe every man deserves to look and feel his best. Our expert barbers combine traditional craftsmanship with modern techniques to deliver grooming experiences that exceed expectations.
              </p>
              <p className="text-gray-400 leading-relaxed mb-8">
                Located in the heart of Maharashtra, our salon offers a luxurious atmosphere where you can relax, unwind, and walk out with confidence. From classic cuts to contemporary styles, we've got you covered.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {['Expert Barbers', 'Premium Products', 'Hygiene First', 'Affordable Prices'].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-[#c8a456]" />
                    <span className="text-gray-300 text-sm">{item}</span>
                  </div>
                ))}
              </div>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-[#c8a456] font-semibold hover:gap-4 transition-all duration-300"
              >
                Learn More About Us <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 lg:py-32 bg-[#0f0f0f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <span className="text-[#c8a456] text-sm font-semibold tracking-widest uppercase">What We Offer</span>
            <h2 className="text-4xl sm:text-5xl font-['Playfair_Display'] font-bold mt-4">
              Our Premium <span className="text-[#c8a456]">Services</span>
            </h2>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
              Discover our range of expert grooming services designed exclusively for the modern Indian gentleman.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                img: 'https://images.pexels.com/photos/1813273/pexels-photo-1813273.jpeg?auto=compress&cs=tinysrgb&w=600',
                title: 'Haircut & Styling',
                desc: 'Classic to contemporary cuts tailored to your face shape and personality.',
                price: '₹299'
              },
              {
                img: 'https://images.pexels.com/photos/9963882/pexels-photo-9963882.jpeg?auto=compress&cs=tinysrgb&w=600',
                title: 'Beard Grooming',
                desc: 'Expert beard shaping, trimming, and styling for a sharp, distinguished look.',
                price: '₹199'
              },
              {
                img: 'https://images.pexels.com/photos/3993440/pexels-photo-3993440.jpeg?auto=compress&cs=tinysrgb&w=600',
                title: 'Hair Color',
                desc: 'Premium hair coloring with top brands for a natural, vibrant appearance.',
                price: '₹599'
              },
              {
                img: 'https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=600',
                title: 'Facial Treatment',
                desc: 'Deep cleansing facials designed for men\'s skin to keep you looking fresh.',
                price: '₹499'
              },
              {
                img: 'https://images.pexels.com/photos/3874161/pexels-photo-3874161.jpeg?auto=compress&cs=tinysrgb&w=600',
                title: 'Head Massage',
                desc: 'Relaxing head massage with herbal oils to relieve stress and boost hair health.',
                price: '₹249'
              },
              {
                img: 'https://images.pexels.com/photos/1813272/pexels-photo-1813272.jpeg?auto=compress&cs=tinysrgb&w=600',
                title: 'Hair Spa',
                desc: 'Deep conditioning spa treatment for silky, smooth, and healthy hair.',
                price: '₹699'
              },
            ].map((service, i) => (
              <motion.div
                key={i}
                {...stagger}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative bg-[#141414] rounded-2xl overflow-hidden border border-white/5 hover:border-[#c8a456]/20 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#c8a456]/5"
              >
                <div className="relative h-52 overflow-hidden">
                  <img src={service.img} alt={service.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141414] to-transparent" />
                  <div className="absolute top-4 right-4 bg-[#c8a456] text-[#0a0a0a] px-3 py-1 rounded-full text-sm font-bold">
                    {service.price}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-['Playfair_Display'] font-bold text-white mb-2 group-hover:text-[#c8a456] transition-colors duration-300">{service.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{service.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div {...fadeInUp} className="text-center mt-12">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#c8a456] to-[#a07c2e] text-[#0a0a0a] font-bold text-sm tracking-wider uppercase rounded-lg hover:shadow-2xl hover:shadow-[#c8a456]/25 hover:scale-105 transition-all duration-300"
            >
              View All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeInUp}>
              <span className="text-[#c8a456] text-sm font-semibold tracking-widest uppercase">Why Choose Us</span>
              <h2 className="text-4xl sm:text-5xl font-['Playfair_Display'] font-bold mt-4 mb-6">
                Why We Are <span className="text-[#c8a456]">Different</span>
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-10">
                We don't just give haircuts — we create experiences. Here's what makes Salon Only the top choice for men's grooming in Maharashtra.
              </p>
              <div className="space-y-6">
                {[
                  { icon: Scissors, title: 'Skilled Barbers', desc: 'Our team of 15+ expert barbers are trained in the latest techniques and classic styles.' },
                  { icon: Shield, title: 'Hygiene & Safety', desc: 'We follow strict hygiene protocols — sanitized tools, fresh towels, and a clean environment.' },
                  { icon: Sparkles, title: 'Premium Products', desc: 'We use only top-tier grooming products from trusted international and Indian brands.' },
                  { icon: Clock, title: 'Minimal Wait Time', desc: 'Book your slot in advance and skip the queue. Your time matters to us.' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 group">
                    <div className="w-12 h-12 bg-[#c8a456]/10 border border-[#c8a456]/20 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-[#c8a456]/20 transition-colors duration-300">
                      <item.icon className="w-5 h-5 text-[#c8a456]" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-1">{item.title}</h4>
                      <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div {...fadeInUp} transition={{ duration: 0.7, delay: 0.2 }} className="relative">
              <img
                src="https://images.pexels.com/photos/1629060/pexels-photo-1629060.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Barber at work"
                className="w-full h-[600px] object-cover rounded-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/40 to-transparent rounded-2xl" />
              {/* Decorative */}
              <div className="absolute -bottom-4 -left-4 w-32 h-32 border-b-2 border-l-2 border-[#c8a456]/30 rounded-bl-2xl" />
              <div className="absolute -top-4 -right-4 w-32 h-32 border-t-2 border-r-2 border-[#c8a456]/30 rounded-tr-2xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 lg:py-32 bg-[#0f0f0f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <span className="text-[#c8a456] text-sm font-semibold tracking-widest uppercase">Testimonials</span>
            <h2 className="text-4xl sm:text-5xl font-['Playfair_Display'] font-bold mt-4">
              What Our <span className="text-[#c8a456]">Clients Say</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: 'Rahul Sharma',
                role: 'Regular Client',
                text: 'Best salon in Maharashtra! The barbers here really understand what you want. Every visit is a great experience.',
                rating: 5
              },
              {
                name: 'Vikram Patil',
                role: 'Premium Member',
                text: 'I\'ve been coming here for 3 years now. The consistency and quality of service is unmatched. Highly recommended!',
                rating: 5
              },
              {
                name: 'Amit Deshmukh',
                role: 'First-time Client',
                text: 'Walked in for a haircut, walked out feeling like a new person. The beard grooming service is exceptional!',
                rating: 5
              },
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                {...stagger}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="bg-[#141414] p-8 rounded-2xl border border-white/5 hover:border-[#c8a456]/20 transition-all duration-500"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-[#c8a456] text-[#c8a456]" />
                  ))}
                </div>
                <p className="text-gray-300 leading-relaxed mb-6 italic">"{testimonial.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#c8a456] to-[#a07c2e] rounded-full flex items-center justify-center text-[#0a0a0a] font-bold text-sm">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">{testimonial.name}</div>
                    <div className="text-gray-500 text-xs">{testimonial.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <span className="text-[#c8a456] text-sm font-semibold tracking-widest uppercase">Our Work</span>
            <h2 className="text-4xl sm:text-5xl font-['Playfair_Display'] font-bold mt-4">
              Style <span className="text-[#c8a456]">Gallery</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'https://images.pexels.com/photos/1813273/pexels-photo-1813273.jpeg?auto=compress&cs=tinysrgb&w=400',
              'https://images.pexels.com/photos/3993256/pexels-photo-3993256.jpeg?auto=compress&cs=tinysrgb&w=400',
              'https://images.pexels.com/photos/1629060/pexels-photo-1629060.jpeg?auto=compress&cs=tinysrgb&w=400',
              'https://images.pexels.com/photos/1805600/pexels-photo-1805600.jpeg?auto=compress&cs=tinysrgb&w=400',
            ].map((img, i) => (
              <motion.div
                key={i}
                {...stagger}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative group rounded-2xl overflow-hidden aspect-square"
              >
                <img src={img} alt="Gallery" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-[#0a0a0a]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-[#c8a456] font-['Playfair_Display'] text-lg font-bold">View</span>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div {...fadeInUp} className="text-center mt-12">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 px-8 py-4 border-2 border-[#c8a456]/30 text-[#c8a456] font-bold text-sm tracking-wider uppercase rounded-lg hover:bg-[#c8a456]/10 hover:border-[#c8a456]/50 transition-all duration-300"
            >
              View Full Gallery <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Salon"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0a0a0a]/85" />
        </div>
        <motion.div {...fadeInUp} className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[#c8a456] text-sm font-semibold tracking-widest uppercase">Ready for a New Look?</span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-['Playfair_Display'] font-bold mt-4 mb-6">
            Book Your <span className="text-[#c8a456]">Appointment</span> Today
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10">
            Don't wait in line — book your slot now and experience premium grooming at Salon Only. Walk in with confidence, walk out with style.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-[#c8a456] to-[#a07c2e] text-[#0a0a0a] font-bold text-sm tracking-wider uppercase rounded-lg hover:shadow-2xl hover:shadow-[#c8a456]/25 hover:scale-105 transition-all duration-300"
            >
              Book Now <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:1234567890"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-[#c8a456]/30 text-[#c8a456] font-bold text-sm tracking-wider uppercase rounded-lg hover:bg-[#c8a456]/10 hover:border-[#c8a456]/50 transition-all duration-300"
            >
              Call: 1234567890
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}