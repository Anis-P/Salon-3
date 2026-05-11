import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7 }
};

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '', phone: '', email: '', service: '', date: '', message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: '', phone: '', email: '', service: '', date: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative py-32 lg:py-40 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/1805600/pexels-photo-1805600.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Contact"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0a0a0a]/80" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="text-[#c8a456] text-sm font-semibold tracking-widest uppercase">Get In Touch</span>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-['Playfair_Display'] font-bold mt-4">
              Contact <span className="text-[#c8a456]">Us</span>
            </h1>
            <p className="text-gray-400 text-lg mt-6 max-w-2xl mx-auto">
              Book an appointment or reach out to us — we'd love to hear from you
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Phone, title: 'Call Us', info: '1234567890', sub: 'Mon-Sat 9AM-9PM' },
              { icon: Mail, title: 'Email Us', info: 'noemail@gmail.com', sub: 'We reply within 24hrs' },
              { icon: MapPin, title: 'Visit Us', info: '123, Maharashtra, India', sub: 'Walk-ins welcome' },
              { icon: Clock, title: 'Working Hours', info: 'Mon-Sat: 9AM-9PM', sub: 'Sun: 10AM-6PM' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-[#141414] p-6 rounded-2xl border border-white/5 hover:border-[#c8a456]/20 transition-all duration-500 text-center"
              >
                <div className="w-14 h-14 bg-[#c8a456]/10 border border-[#c8a456]/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-6 h-6 text-[#c8a456]" />
                </div>
                <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                <p className="text-[#c8a456] text-sm font-medium">{item.info}</p>
                <p className="text-gray-500 text-xs mt-1">{item.sub}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form + Map */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <motion.div {...fadeInUp}>
              <span className="text-[#c8a456] text-sm font-semibold tracking-widest uppercase">Book Appointment</span>
              <h2 className="text-3xl sm:text-4xl font-['Playfair_Display'] font-bold mt-3 mb-8">
                Schedule Your <span className="text-[#c8a456]">Visit</span>
              </h2>

              {submitted && (
                <div className="mb-6 p-4 bg-green-900/20 border border-green-500/20 rounded-xl flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span className="text-green-300 text-sm">Thank you! We'll contact you shortly to confirm your appointment.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Your name"
                      className="w-full px-4 py-3 bg-[#141414] border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-[#c8a456]/50 focus:outline-none focus:ring-1 focus:ring-[#c8a456]/30 transition-all duration-300"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="Your phone"
                      className="w-full px-4 py-3 bg-[#141414] border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-[#c8a456]/50 focus:outline-none focus:ring-1 focus:ring-[#c8a456]/30 transition-all duration-300"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your email"
                    className="w-full px-4 py-3 bg-[#141414] border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-[#c8a456]/50 focus:outline-none focus:ring-1 focus:ring-[#c8a456]/30 transition-all duration-300"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-2">Service *</label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-[#141414] border border-white/10 rounded-xl text-white focus:border-[#c8a456]/50 focus:outline-none focus:ring-1 focus:ring-[#c8a456]/30 transition-all duration-300 appearance-none"
                    >
                      <option value="" className="bg-[#141414]">Select a service</option>
                      <option value="haircut" className="bg-[#141414]">Haircut & Styling - ₹299</option>
                      <option value="beard" className="bg-[#141414]">Beard Grooming - ₹199</option>
                      <option value="color" className="bg-[#141414]">Hair Color - ₹599</option>
                      <option value="facial" className="bg-[#141414]">Facial Treatment - ₹499</option>
                      <option value="massage" className="bg-[#141414]">Head Massage - ₹249</option>
                      <option value="spa" className="bg-[#141414]">Hair Spa - ₹699</option>
                      <option value="basic" className="bg-[#141414]">Basic Grooming Package - ₹449</option>
                      <option value="royal" className="bg-[#141414]">Royal Package - ₹999</option>
                      <option value="premium" className="bg-[#141414]">Premium Makeover - ₹1499</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-2">Preferred Date *</label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-[#141414] border border-white/10 rounded-xl text-white focus:border-[#c8a456]/50 focus:outline-none focus:ring-1 focus:ring-[#c8a456]/30 transition-all duration-300"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Any special requests or notes..."
                    className="w-full px-4 py-3 bg-[#141414] border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-[#c8a456]/50 focus:outline-none focus:ring-1 focus:ring-[#c8a456]/30 transition-all duration-300 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-[#c8a456] to-[#a07c2e] text-[#0a0a0a] font-bold text-sm tracking-wider uppercase rounded-xl hover:shadow-2xl hover:shadow-[#c8a456]/25 hover:scale-105 transition-all duration-300"
                >
                  <Send className="w-4 h-4" />
                  Book Appointment
                </button>
              </form>
            </motion.div>

            {/* Map / Info */}
            <motion.div {...fadeInUp} transition={{ duration: 0.7, delay: 0.2 }}>
              <div className="bg-[#141414] rounded-2xl overflow-hidden border border-white/5 h-full">
                {/* Map */}
                <div className="h-72 bg-[#1a1a1a] flex items-center justify-center relative">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.11609823277!2d72.74109995709657!3d19.08219783958221!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMaharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Location Map"
                  />
                </div>

                {/* Additional Info */}
                <div className="p-8">
                  <h3 className="text-xl font-['Playfair_Display'] font-bold text-white mb-6">Visit Our Salon</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <MapPin className="w-5 h-5 text-[#c8a456] mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-white font-medium">Address</p>
                        <p className="text-gray-400 text-sm">123, Maharashtra, India</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <Phone className="w-5 h-5 text-[#c8a456] mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-white font-medium">Phone</p>
                        <p className="text-gray-400 text-sm">1234567890</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <Mail className="w-5 h-5 text-[#c8a456] mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-white font-medium">Email</p>
                        <p className="text-gray-400 text-sm">noemail@gmail.com</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <Clock className="w-5 h-5 text-[#c8a456] mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-white font-medium">Working Hours</p>
                        <p className="text-gray-400 text-sm">Mon - Sat: 9:00 AM - 9:00 PM</p>
                        <p className="text-gray-400 text-sm">Sunday: 10:00 AM - 6:00 PM</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 p-5 bg-[#c8a456]/5 border border-[#c8a456]/10 rounded-xl">
                    <p className="text-[#c8a456] font-semibold text-sm mb-2">💡 Pro Tip</p>
                    <p className="text-gray-400 text-sm">Book your appointment in advance to avoid waiting. Walk-ins are also welcome but may have a wait time during peak hours.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}