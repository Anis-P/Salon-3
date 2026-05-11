import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Shield, Users, Award, Heart, Target, Eye } from 'lucide-react';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7 }
};

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="relative py-32 lg:py-40 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/3993256/pexels-photo-3993256.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Salon"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0a0a0a]/80" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="text-[#c8a456] text-sm font-semibold tracking-widest uppercase">Our Story</span>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-['Playfair_Display'] font-bold mt-4">
              About <span className="text-[#c8a456]">Salon Only</span>
            </h1>
            <p className="text-gray-400 text-lg mt-6 max-w-2xl mx-auto">
              Crafting confidence through exceptional grooming since 2016
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeInUp}>
              <span className="text-[#c8a456] text-sm font-semibold tracking-widest uppercase">Our Journey</span>
              <h2 className="text-4xl sm:text-5xl font-['Playfair_Display'] font-bold mt-4 mb-6">
                From a Small Shop to <span className="text-[#c8a456]">Maharashtra's Finest</span>
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-6">
                Salon Only was founded in 2016 with a simple vision — to provide men with a grooming experience that goes beyond just a haircut. What started as a small barbershop in Maharashtra has now grown into one of the most trusted names in men's grooming.
              </p>
              <p className="text-gray-400 leading-relaxed mb-6">
                Our founder believed that every man deserves to feel confident and look his best, regardless of his background or budget. This philosophy drives everything we do — from the products we choose to the barbers we hire.
              </p>
              <p className="text-gray-400 leading-relaxed">
                Today, with a team of 15+ skilled barbers and over 5000 satisfied clients, Salon Only stands as a testament to quality, consistency, and the art of men's grooming.
              </p>
            </motion.div>

            <motion.div {...fadeInUp} transition={{ duration: 0.7, delay: 0.2 }} className="relative">
              <img
                src="https://images.pexels.com/photos/1629060/pexels-photo-1629060.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Our story"
                className="w-full h-[500px] object-cover rounded-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-[#c8a456] text-[#0a0a0a] p-6 rounded-2xl shadow-2xl">
                <div className="text-3xl font-['Playfair_Display'] font-bold">5000+</div>
                <div className="text-sm font-semibold uppercase tracking-wider">Happy Clients</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission Vision Values */}
      <section className="py-24 lg:py-32 bg-[#0f0f0f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <span className="text-[#c8a456] text-sm font-semibold tracking-widest uppercase">What Drives Us</span>
            <h2 className="text-4xl sm:text-5xl font-['Playfair_Display'] font-bold mt-4">
              Mission, Vision & <span className="text-[#c8a456]">Values</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: 'Our Mission',
                desc: 'To provide every man with an exceptional grooming experience that boosts confidence and style, using the best techniques and products at affordable prices.'
              },
              {
                icon: Eye,
                title: 'Our Vision',
                desc: 'To become the most trusted and loved men\'s grooming brand in India, setting new standards in quality, hygiene, and customer satisfaction.'
              },
              {
                icon: Heart,
                title: 'Our Values',
                desc: 'Quality without compromise, hygiene first, customer satisfaction above all, continuous learning, and respect for every individual who walks through our doors.'
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="bg-[#141414] p-8 rounded-2xl border border-white/5 hover:border-[#c8a456]/20 transition-all duration-500 text-center"
              >
                <div className="w-16 h-16 bg-[#c8a456]/10 border border-[#c8a456]/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <item.icon className="w-7 h-7 text-[#c8a456]" />
                </div>
                <h3 className="text-xl font-['Playfair_Display'] font-bold text-white mb-4">{item.title}</h3>
                <p className="text-gray-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <span className="text-[#c8a456] text-sm font-semibold tracking-widest uppercase">Our Team</span>
            <h2 className="text-4xl sm:text-5xl font-['Playfair_Display'] font-bold mt-4">
              Meet Our <span className="text-[#c8a456]">Expert Barbers</span>
            </h2>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
              Our talented team of barbers brings years of experience and passion for grooming to every client.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Rajesh Kulkarni', role: 'Senior Barber', exp: '12 Years' },
              { name: 'Suresh Jadhav', role: 'Style Expert', exp: '10 Years' },
              { name: 'Manoj Pawar', role: 'Beard Specialist', exp: '8 Years' },
              { name: 'Deepak More', role: 'Hair Colorist', exp: '9 Years' },
            ].map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group bg-[#141414] rounded-2xl overflow-hidden border border-white/5 hover:border-[#c8a456]/20 transition-all duration-500"
              >
                <div className="h-64 bg-gradient-to-br from-[#1a1a1a] to-[#0f0f0f] flex items-center justify-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-[#c8a456] to-[#a07c2e] rounded-full flex items-center justify-center text-[#0a0a0a] text-3xl font-['Playfair_Display'] font-bold">
                    {member.name.charAt(0)}
                  </div>
                </div>
                <div className="p-6 text-center">
                  <h4 className="text-lg font-semibold text-white group-hover:text-[#c8a456] transition-colors duration-300">{member.name}</h4>
                  <p className="text-[#c8a456] text-sm mt-1">{member.role}</p>
                  <p className="text-gray-500 text-xs mt-2">{member.exp} Experience</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="py-24 lg:py-32 bg-[#0f0f0f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeInUp} className="relative">
              <img
                src="https://images.pexels.com/photos/1805600/pexels-photo-1805600.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Why choose us"
                className="w-full h-[500px] object-cover rounded-2xl"
              />
            </motion.div>

            <motion.div {...fadeInUp} transition={{ duration: 0.7, delay: 0.2 }}>
              <span className="text-[#c8a456] text-sm font-semibold tracking-widest uppercase">Why Choose Us</span>
              <h2 className="text-4xl sm:text-5xl font-['Playfair_Display'] font-bold mt-4 mb-8">
                The Salon Only <span className="text-[#c8a456]">Difference</span>
              </h2>
              <div className="space-y-6">
                {[
                  { icon: Shield, title: '100% Hygiene Guaranteed', desc: 'Every tool is sanitized, every towel is fresh. Your health is our priority.' },
                  { icon: Users, title: 'Trained Professionals', desc: 'All our barbers undergo rigorous training and regular skill upgrades.' },
                  { icon: Award, title: 'Award-Winning Service', desc: 'Recognized as the best men\'s salon in the region for 3 consecutive years.' },
                  { icon: Heart, title: 'Customer First', desc: 'Your satisfaction is our success. We listen, understand, and deliver.' },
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
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 lg:py-32">
        <motion.div {...fadeInUp} className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-['Playfair_Display'] font-bold mb-6">
            Ready to Experience <span className="text-[#c8a456]">the Best?</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10">
            Visit Salon Only and discover why thousands of men trust us with their look.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#c8a456] to-[#a07c2e] text-[#0a0a0a] font-bold text-sm tracking-wider uppercase rounded-lg hover:shadow-2xl hover:shadow-[#c8a456]/25 hover:scale-105 transition-all duration-300"
          >
            Book Appointment <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </section>
    </div>
  );
}