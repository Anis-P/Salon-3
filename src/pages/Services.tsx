import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Scissors, Crown, Sparkles } from 'lucide-react';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7 }
};

const services = [
  {
    img: 'https://images.pexels.com/photos/1813273/pexels-photo-1813273.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Haircut & Styling',
    desc: 'From classic crew cuts to modern fades, our expert barbers craft the perfect look for your face shape and lifestyle. We specialize in all styles — buzz cut, side part, pompadour, undercut, and more.',
    price: '₹299',
    duration: '30-45 min',
    includes: ['Consultation', 'Hair Wash', 'Cut & Style', 'Finishing Touch']
  },
  {
    img: 'https://images.pexels.com/photos/9963882/pexels-photo-9963882.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Beard Grooming',
    desc: 'Get a perfectly sculpted beard that complements your face. Our beard specialists offer trimming, shaping, hot towel treatment, and beard oil application for a polished, masculine look.',
    price: '₹199',
    duration: '20-30 min',
    includes: ['Beard Trim', 'Shape & Line-up', 'Hot Towel', 'Beard Oil']
  },
  {
    img: 'https://images.pexels.com/photos/3993440/pexels-photo-3993440.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Hair Color',
    desc: 'Cover greys or try a bold new look with our premium hair coloring service. We use top-quality Indian and international brands for natural-looking, long-lasting results.',
    price: '₹599',
    duration: '60-90 min',
    includes: ['Color Consultation', 'Patch Test', 'Application', 'After-care Tips']
  },
  {
    img: 'https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Facial Treatment',
    desc: 'Specially designed facials for men\'s skin. Deep cleansing, exfoliation, and hydration to remove dirt, tan, and dead skin. Walk out with a fresh, glowing complexion.',
    price: '₹499',
    duration: '45-60 min',
    includes: ['Deep Cleanse', 'Exfoliation', 'Face Mask', 'Moisturizing']
  },
  {
    img: 'https://images.pexels.com/photos/3874161/pexels-photo-3874161.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Head Massage',
    desc: 'Relax and rejuvenate with our soothing head massage using herbal oils. Helps reduce stress, improve blood circulation, and promote healthy hair growth.',
    price: '₹249',
    duration: '20-30 min',
    includes: ['Herbal Oil', 'Scalp Massage', 'Pressure Points', 'Relaxation']
  },
  {
    img: 'https://images.pexels.com/photos/1813272/pexels-photo-1813272.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Hair Spa',
    desc: 'Deep conditioning spa treatment to repair damaged hair, reduce dandruff, and add shine. Includes steam therapy and nourishing mask for silky, smooth hair.',
    price: '₹699',
    duration: '60-75 min',
    includes: ['Hair Wash', 'Deep Conditioning', 'Steam Therapy', 'Serum Application']
  },
];

const packages = [
  {
    icon: Scissors,
    name: 'Basic Grooming',
    price: '₹449',
    services: ['Haircut & Styling', 'Beard Trim'],
    popular: false
  },
  {
    icon: Crown,
    name: 'Royal Package',
    price: '₹999',
    services: ['Haircut & Styling', 'Beard Grooming', 'Facial Treatment', 'Head Massage'],
    popular: true
  },
  {
    icon: Sparkles,
    name: 'Premium Makeover',
    price: '₹1499',
    services: ['Haircut & Styling', 'Beard Grooming', 'Hair Color', 'Facial Treatment', 'Hair Spa', 'Head Massage'],
    popular: false
  },
];

export default function Services() {
  return (
    <div>
      {/* Hero */}
      <section className="relative py-32 lg:py-40 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/3993440/pexels-photo-3993440.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Services"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0a0a0a]/80" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="text-[#c8a456] text-sm font-semibold tracking-widest uppercase">What We Offer</span>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-['Playfair_Display'] font-bold mt-4">
              Our <span className="text-[#c8a456]">Services</span>
            </h1>
            <p className="text-gray-400 text-lg mt-6 max-w-2xl mx-auto">
              Premium grooming services designed exclusively for the modern Indian gentleman
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {services.map((service, i) => (
              <motion.div
                key={i}
                {...fadeInUp}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                className={`grid lg:grid-cols-2 gap-8 items-center ${i % 2 === 1 ? 'lg:direction-rtl' : ''}`}
              >
                <div className={`${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="relative rounded-2xl overflow-hidden">
                    <img src={service.img} alt={service.title} className="w-full h-[350px] object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/40 to-transparent" />
                    <div className="absolute top-4 left-4 bg-[#c8a456] text-[#0a0a0a] px-4 py-2 rounded-lg font-bold text-lg">
                      {service.price}
                    </div>
                    <div className="absolute top-4 right-4 bg-[#0a0a0a]/80 backdrop-blur-sm text-white px-3 py-1.5 rounded-lg text-sm">
                      {service.duration}
                    </div>
                  </div>
                </div>
                <div className={`${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <h3 className="text-3xl font-['Playfair_Display'] font-bold text-white mb-4">{service.title}</h3>
                  <p className="text-gray-400 leading-relaxed mb-6">{service.desc}</p>
                  <div className="space-y-3 mb-8">
                    {service.includes.map((item, j) => (
                      <div key={j} className="flex items-center gap-3">
                        <Check className="w-4 h-4 text-[#c8a456]" />
                        <span className="text-gray-300 text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#c8a456] to-[#a07c2e] text-[#0a0a0a] font-bold text-sm tracking-wider uppercase rounded-lg hover:shadow-lg hover:shadow-[#c8a456]/25 hover:scale-105 transition-all duration-300"
                  >
                    Book Now <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-24 lg:py-32 bg-[#0f0f0f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <span className="text-[#c8a456] text-sm font-semibold tracking-widest uppercase">Best Deals</span>
            <h2 className="text-4xl sm:text-5xl font-['Playfair_Display'] font-bold mt-4">
              Our <span className="text-[#c8a456]">Packages</span>
            </h2>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
              Save more with our specially curated grooming packages
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {packages.map((pkg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className={`relative bg-[#141414] rounded-2xl overflow-hidden border transition-all duration-500 ${
                  pkg.popular
                    ? 'border-[#c8a456]/40 shadow-xl shadow-[#c8a456]/10 scale-105'
                    : 'border-white/5 hover:border-[#c8a456]/20'
                }`}
              >
                {pkg.popular && (
                  <div className="bg-[#c8a456] text-[#0a0a0a] text-center py-2 text-sm font-bold uppercase tracking-wider">
                    Most Popular
                  </div>
                )}
                <div className="p-8">
                  <div className="w-14 h-14 bg-[#c8a456]/10 border border-[#c8a456]/20 rounded-xl flex items-center justify-center mb-6">
                    <pkg.icon className="w-6 h-6 text-[#c8a456]" />
                  </div>
                  <h3 className="text-xl font-['Playfair_Display'] font-bold text-white mb-2">{pkg.name}</h3>
                  <div className="text-4xl font-['Playfair_Display'] font-bold text-[#c8a456] mb-6">{pkg.price}</div>
                  <div className="space-y-3 mb-8">
                    {pkg.services.map((service, j) => (
                      <div key={j} className="flex items-center gap-3">
                        <Check className="w-4 h-4 text-[#c8a456]" />
                        <span className="text-gray-300 text-sm">{service}</span>
                      </div>
                    ))}
                  </div>
                  <Link
                    to="/contact"
                    className={`block text-center py-3 rounded-lg font-bold text-sm tracking-wider uppercase transition-all duration-300 ${
                      pkg.popular
                        ? 'bg-gradient-to-r from-[#c8a456] to-[#a07c2e] text-[#0a0a0a] hover:shadow-lg hover:shadow-[#c8a456]/25'
                        : 'border-2 border-[#c8a456]/30 text-[#c8a456] hover:bg-[#c8a456]/10'
                    }`}
                  >
                    Book Now
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 lg:py-32">
        <motion.div {...fadeInUp} className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-['Playfair_Display'] font-bold mb-6">
            Not Sure What <span className="text-[#c8a456]">You Need?</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10">
            Walk in or call us — our experts will recommend the perfect service for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-[#c8a456] to-[#a07c2e] text-[#0a0a0a] font-bold text-sm tracking-wider uppercase rounded-lg hover:shadow-2xl hover:shadow-[#c8a456]/25 hover:scale-105 transition-all duration-300"
            >
              Book Appointment <ArrowRight className="w-4 h-4" />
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