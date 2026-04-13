import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ZoomIn, Rabbit, Camera } from 'lucide-react';

const categories = ['All', 'Classroom', 'Playground', 'Events', 'Art & Craft'];

const images = [
  { id: 1, category: 'Classroom', url: 'https://picsum.photos/seed/class1/800/600', title: 'Story Time' },
  { id: 2, category: 'Playground', url: 'https://picsum.photos/seed/play1/800/600', title: 'Outdoor Fun' },
  { id: 3, category: 'Events', url: 'https://picsum.photos/seed/event1/800/600', title: 'Annual Day' },
  { id: 4, category: 'Art & Craft', url: 'https://picsum.photos/seed/art1/800/600', title: 'Painting Session' },
  { id: 5, category: 'Classroom', url: 'https://picsum.photos/seed/class2/800/600', title: 'Learning Math' },
  { id: 6, category: 'Playground', url: 'https://picsum.photos/seed/play2/800/600', title: 'Slide Time' },
  { id: 7, category: 'Events', url: 'https://picsum.photos/seed/event2/800/600', title: 'Sports Meet' },
  { id: 8, category: 'Art & Craft', url: 'https://picsum.photos/seed/art2/800/600', title: 'Clay Modeling' },
  { id: 9, category: 'Classroom', url: 'https://picsum.photos/seed/class3/800/600', title: 'Group Activity' },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState<typeof images[0] | null>(null);

  const filteredImages = activeCategory === 'All' 
    ? images 
    : images.filter(img => img.category === activeCategory);

  return (
    <div className="py-20 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center space-x-2 bg-bunny-pink/10 px-4 py-2 rounded-full text-bunny-pink font-bold text-sm uppercase tracking-wider"
          >
            <Camera className="h-4 w-4" />
            <span>Our Memories</span>
          </motion.div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
            A Glimpse Into <span className="text-bunny-pink">Bunnyland</span>
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Capture the joy, laughter, and learning moments of our little bunnies.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-8 py-3 rounded-full font-bold text-lg transition-all ${
                activeCategory === category
                  ? 'bg-bunny-pink text-white shadow-xl shadow-bunny-pink/20'
                  : 'bg-gray-100 text-gray-600 hover:bg-bunny-pink/10 hover:text-bunny-pink'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((image) => (
              <motion.div
                key={image.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4 }}
                className="group relative cursor-pointer"
                onClick={() => setSelectedImage(image)}
              >
                <div className="relative aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-xl border-4 border-white group-hover:border-bunny-pink/20 transition-all">
                  <img
                    src={image.url}
                    alt={image.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-bunny-pink/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="bg-white p-4 rounded-full text-bunny-pink transform translate-y-4 group-hover:translate-y-0 transition-transform">
                      <ZoomIn className="h-8 w-8" />
                    </div>
                  </div>
                </div>
                <div className="mt-4 text-center">
                  <h3 className="text-xl font-bold text-gray-900">{image.title}</h3>
                  <p className="text-bunny-pink font-medium">{image.category}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() => setSelectedImage(null)}
            >
              <button
                className="absolute top-8 right-8 text-white hover:text-bunny-pink transition-colors"
                onClick={() => setSelectedImage(null)}
              >
                <X className="h-10 w-10" />
              </button>
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="max-w-5xl w-full relative"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={selectedImage.url}
                  alt={selectedImage.title}
                  className="w-full h-auto rounded-[3rem] shadow-2xl border-8 border-white/10"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-16 left-0 right-0 text-center text-white">
                  <h2 className="text-3xl font-bold">{selectedImage.title}</h2>
                  <p className="text-xl text-white/70">{selectedImage.category}</p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
