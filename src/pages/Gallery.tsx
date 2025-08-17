import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Play, Calendar } from 'lucide-react';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All' },
    { id: 'education', name: 'Education' },
    { id: 'health', name: 'Healthcare' },
    { id: 'tech', name: 'Technology' },
    { id: 'events', name: 'Events' },
    { id: 'community', name: 'Community' },
  ];

  const galleryItems = [
    {
      id: 1,
      type: 'image',
      src: 'https://images.pexels.com/photos/8535309/pexels-photo-8535309.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'education',
      title: 'Back to School Program 2024',
      date: '2024-01-15',
      description: 'Children receiving their new school supplies and uniforms for the new academic year.'
    },
    {
      id: 2,
      type: 'image',
      src: 'https://images.pexels.com/photos/8923183/pexels-photo-8923183.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'tech',
      title: 'Girls Tech Initiative Workshop',
      date: '2024-02-20',
      description: 'Young girls learning coding and computer skills in our technology program.'
    },
    {
      id: 3,
      type: 'video',
      src: 'https://www.youtube.com/watch?v=yMFZEe1ul0A',
      thumbnail: 'https://images.pexels.com/photos/8535230/pexels-photo-8535230.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'events',
      title: 'Impact Story - Education Changes Lives',
      date: '2024-03-10',
      description: 'A heartwarming video showcasing the impact of our education programs.'
    },
    {
      id: 4,
      type: 'image',
      src: 'https://images.pexels.com/photos/8923182/pexels-photo-8923182.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'health',
      title: 'Healthcare Outreach Program',
      date: '2024-01-25',
      description: 'Medical checkups and health education in rural communities.'
    },
    {
      id: 5,
      type: 'image',
      src: 'https://images.pexels.com/photos/8535292/pexels-photo-8535292.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'community',
      title: 'Community Celebration',
      date: '2024-02-14',
      description: 'Celebrating achievements with children and their families.'
    },
    {
      id: 6,
      type: 'video',
      src: 'https://www.youtube.com/watch?v=KmvgIzSeAnk&t=62s',
      thumbnail: 'https://images.pexels.com/photos/8535309/pexels-photo-8535309.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'tech',
      title: 'Technology Training Highlights',
      date: '2024-03-05',
      description: 'Highlights from our technology training programs for children.'
    },
    {
      id: 7,
      type: 'image',
      src: 'https://images.pexels.com/photos/8535230/pexels-photo-8535230.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'events',
      title: 'Annual Fundraising Gala',
      date: '2024-01-30',
      description: 'Our annual gala bringing together supporters and community members.'
    },
    {
      id: 8,
      type: 'image',
      src: 'https://images.pexels.com/photos/8923183/pexels-photo-8923183.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'education',
      title: 'Reading Program Success',
      date: '2024-02-28',
      description: 'Children showcasing their improved reading skills.'
    },
    {
      id: 9,
      type: 'image',
      src: 'https://images.pexels.com/photos/8923182/pexels-photo-8923182.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'health',
      title: 'Nutrition Education Workshop',
      date: '2024-03-15',
      description: 'Teaching children and families about healthy eating habits.'
    },
  ];

  const filteredItems = activeCategory === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory);

  const openLightbox = (item) => {
    if (item.type === 'video') {
      window.open(item.src, '_blank');
    } else {
      setSelectedImage(item);
    }
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-teal-600 to-teal-700 text-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Photo & Video Gallery</h1>
            <p className="text-xl text-teal-100 leading-relaxed">
              Explore moments of joy, growth, and transformation from our programs 
              and events throughout the years.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            className="flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                  activeCategory === category.id
                    ? 'bg-teal-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.name}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            layout
          >
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer group hover:shadow-xl transition-shadow duration-300"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onClick={() => openLightbox(item)}
                layout
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={item.type === 'video' ? item.thumbnail : item.src}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  {item.type === 'video' && (
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center">
                        <Play className="w-8 h-8 text-teal-600 ml-1" />
                      </div>
                    </div>
                  )}
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-gray-700">
                    {categories.find(cat => cat.id === item.category)?.name}
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-teal-600 transition-colors">
                    {item.title}
                  </h3>
                  <div className="flex items-center text-gray-500 mb-3">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span className="text-sm">
                      {new Date(item.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {filteredItems.length === 0 && (
            <motion.div
              className="text-center py-16"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-xl text-gray-500">No items found in this category.</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <motion.div
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedImage(null)}
        >
          <motion.div
            className="relative max-w-4xl max-h-[90vh] bg-white rounded-2xl overflow-hidden"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 w-10 h-10 bg-black/50 text-white rounded-full flex items-center justify-center hover:bg-black/70 transition-colors z-10"
            >
              <X className="w-6 h-6" />
            </button>
            
            <img
              src={selectedImage.src}
              alt={selectedImage.title}
              className="w-full h-auto max-h-[70vh] object-contain"
            />
            
            <div className="p-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {selectedImage.title}
              </h3>
              <div className="flex items-center text-gray-500 mb-3">
                <Calendar className="w-4 h-4 mr-2" />
                <span className="text-sm">
                  {new Date(selectedImage.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </span>
              </div>
              <p className="text-gray-600 leading-relaxed">
                {selectedImage.description}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default Gallery;