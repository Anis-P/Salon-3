import { motion } from 'framer-motion';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7 }
};

const galleryImages = [
  {
    src: 'https://images.pexels.com/photos/1813273/pexels-photo-1813273.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Classic Haircut',
    category: 'Haircut'
  },
  {
    src: 'https://images.pexels.com/photos/3993256/pexels-photo-3993256.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Salon Interior',
    category: 'Salon'
  },
  {
    src: 'https://images.pexels.com/photos/1629060/pexels-photo-1629060.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Precision Cut',
    category: 'Haircut'
  },
  {
    src: 'https://images.pexels.com/photos/1805600/pexels-photo-1805600.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Styling Session',
    category: 'Styling'
  },
  {
    src: 'https://images.pexels.com/photos/9963882/pexels-photo-9963882.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Beard Grooming',
    category: 'Beard'
  },
  {
    src: 'https://images.pexels.com/photos/3993440/pexels-photo-3993440.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Hair Color',
    category: 'Color'
  },
  {
    src: 'https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Facial Treatment',
    category: 'Facial'
  },
  {
    src: 'https://images.pexels.com/photos/3874161/pexels-photo-3874161.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Head Massage',
    category: 'Massage'
  },
  {
    src: 'https://images.pexels.com/photos/1813272/pexels-photo-1813272.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Hair Spa',
    category: 'Spa'
  },
  {
    src: 'https://images.pexels.com/photos/2881253/pexels-photo-2881253.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Modern Fade',
    category: 'Haircut'
  },
  {
    src: 'https://images.pexels.com/photos/3779037/pexels-photo-3779037.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Beard Styling',
    category: 'Beard'
  },
  {
    src: 'https://images.pexels.com/photos/1319461/pexels-photo-1319461.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Premium Setup',
    category: 'Salon'
  },
];

export default function Gallery() {
  return (
    <div>
      {/* Hero */}
      <section className="relative py-32 lg:py-40 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/1813273/pexels-photo-1813273.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Gallery"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0a0a0a]/80" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="text-[#c8a456] text-sm font-semibold tracking-widest uppercase">Our Work</span>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-['Playfair_Display'] font-bold mt-4">
              Style <span className="text-[#c8a456]">Gallery</span>
            </h1>
            <p className="text-gray-400 text-lg mt-6 max-w-2xl mx-auto">
              A showcase of our finest work — from classic cuts to modern styles
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group relative rounded-2xl overflow-hidden aspect-[4/3]"
              >
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-[#c8a456] text-xs font-semibold tracking-widest uppercase">{image.category}</span>
                  <h3 className="text-white text-xl font-['Playfair_Display'] font-bold mt-1">{image.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram CTA */}
      <section className="py-24 lg:py-32 bg-[#0f0f0f]">
        <motion.div {...fadeInUp} className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[#c8a456] text-sm font-semibold tracking-widest uppercase">Follow Us</span>
          <h2 className="text-4xl sm:text-5xl font-['Playfair_Display'] font-bold mt-4 mb-6">
            Stay Connected on <span className="text-[#c8a456]">Instagram</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-8">
            Follow us for daily style inspiration, grooming tips, and behind-the-scenes action.
          </p>
          <a
            href="#"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#c8a456] to-[#a07c2e] text-[#0a0a0a] font-bold text-sm tracking-wider uppercase rounded-lg hover:shadow-2xl hover:shadow-[#c8a456]/25 hover:scale-105 transition-all duration-300"
          >
            @salononly
          </a>
        </motion.div>
      </section>
    </div>
  );
}