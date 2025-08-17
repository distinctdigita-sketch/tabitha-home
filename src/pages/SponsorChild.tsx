import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, MapPin, Calendar, BookOpen, Users } from 'lucide-react';

const SponsorChild = () => {
  const [selectedChild, setSelectedChild] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const children = [
    {
      id: 1,
      name: 'Amara',
      age: 8,
      location: 'Lagos, Nigeria',
      story: 'Amara loves learning and dreams of becoming a teacher. She lives with her grandmother after losing her parents and needs support to continue her education.',
      image: 'https://images.pexels.com/photos/8535292/pexels-photo-8535292.jpeg?auto=compress&cs=tinysrgb&w=400',
      interests: ['Reading', 'Drawing', 'Mathematics'],
      needsHelp: 'School fees, uniforms, and supplies'
    },
    {
      id: 2,
      name: 'Kemi',
      age: 12,
      location: 'Abuja, Nigeria',
      story: 'Kemi is passionate about technology and wants to become a software developer. She participates in our Girls Tech Initiative and shows great promise.',
      image: 'https://images.pexels.com/photos/8923183/pexels-photo-8923183.jpeg?auto=compress&cs=tinysrgb&w=400',
      interests: ['Technology', 'Coding', 'Science'],
      needsHelp: 'Computer access and tech training materials'
    },
    {
      id: 3,
      name: 'Emeka',
      age: 10,
      location: 'Port Harcourt, Nigeria',
      story: 'Emeka is a bright and curious boy who loves asking questions about everything. He dreams of becoming a doctor to help other children in his community.',
      image: 'https://images.pexels.com/photos/8535230/pexels-photo-8535230.jpeg?auto=compress&cs=tinysrgb&w=400',
      interests: ['Science', 'Football', 'Helping others'],
      needsHelp: 'Healthcare access and educational support'
    },
    {
      id: 4,
      name: 'Fatima',
      age: 9,
      location: 'Kano, Nigeria',
      story: 'Fatima is a gentle soul who loves helping younger children. She wants to become a nurse and takes care of her three younger siblings.',
      image: 'https://images.pexels.com/photos/8923182/pexels-photo-8923182.jpeg?auto=compress&cs=tinysrgb&w=400',
      interests: ['Caring for others', 'Stories', 'Art'],
      needsHelp: 'Healthcare and educational materials'
    },
  ];

  const handleSponsorClick = (child) => {
    setSelectedChild(child);
    setShowForm(true);
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-orange-500 to-orange-600 text-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Sponsor a Child</h1>
            <p className="text-xl text-orange-100 leading-relaxed">
              Create a lasting bond with a child in need. Your sponsorship provides 
              education, healthcare, and hope for a brighter future.
            </p>
          </motion.div>
        </div>
      </section>

      {/* How Sponsorship Works */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How Child Sponsorship Works</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Your monthly contribution creates a meaningful connection while providing essential support
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '1',
                title: 'Choose a Child',
                description: 'Browse profiles and select a child whose story resonates with you.',
                icon: Heart,
              },
              {
                step: '2',
                title: 'Monthly Support',
                description: 'Your monthly contribution provides education, healthcare, and basic needs.',
                icon: Calendar,
              },
              {
                step: '3',
                title: 'Stay Connected',
                description: 'Receive updates, photos, and letters to see your impact firsthand.',
                icon: Users,
              },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                className="text-center bg-white p-6 rounded-xl shadow-lg"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-8 h-8 text-orange-600" />
                </div>
                <div className="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-sm font-bold">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Children Profiles */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet the Children</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Each child has a unique story and dreams for the future. Your sponsorship 
              can help make those dreams a reality.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {children.map((child, index) => (
              <motion.div
                key={child.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="h-64 overflow-hidden">
                  <img
                    src={child.image}
                    alt={child.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-bold text-gray-900">{child.name}</h3>
                    <div className="flex items-center text-gray-600">
                      <Calendar className="w-4 h-4 mr-1" />
                      <span className="text-sm">{child.age} years old</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center text-gray-600 mb-4">
                    <MapPin className="w-4 h-4 mr-2" />
                    <span className="text-sm">{child.location}</span>
                  </div>

                  <p className="text-gray-600 mb-4 leading-relaxed">{child.story}</p>

                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Interests:</h4>
                    <div className="flex flex-wrap gap-2">
                      {child.interests.map((interest) => (
                        <span
                          key={interest}
                          className="bg-teal-100 text-teal-700 px-3 py-1 rounded-full text-sm"
                        >
                          {interest}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-2">Needs help with:</h4>
                    <p className="text-gray-600 text-sm">{child.needsHelp}</p>
                  </div>

                  <button
                    onClick={() => handleSponsorClick(child)}
                    className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 px-6 rounded-full font-semibold transition-colors duration-200"
                  >
                    Sponsor {child.name}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sponsorship Form Modal */}
      {showForm && selectedChild && (
        <motion.div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-white rounded-2xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Sponsor {selectedChild.name}
            </h3>
            
            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    First Name *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Sponsorship Duration
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                  <option value="monthly">Monthly ($50/month)</option>
                  <option value="yearly">Yearly ($600/year)</option>
                </select>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="recurring"
                  className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                />
                <label htmlFor="recurring" className="ml-2 block text-sm text-gray-700">
                  Set up recurring payments
                </label>
              </div>

              <div className="flex space-x-4 pt-4">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-1 border-2 border-gray-300 text-gray-700 py-3 px-6 rounded-lg font-medium hover:bg-gray-50 transition-colors duration-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-3 px-6 rounded-lg font-medium transition-colors duration-200"
                >
                  Start Sponsorship
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default SponsorChild;