import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Users, ArrowRight, Heart } from 'lucide-react';

const Events = () => {
  const [showRsvpForm, setShowRsvpForm] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const upcomingEvents = [
    {
      id: 1,
      title: 'Annual Fundraising Gala 2024',
      date: '2024-04-20',
      time: '18:00',
      location: 'Lagos Continental Hotel, Victoria Island',
      description: 'Join us for an elegant evening of celebration, inspiration, and fundraising. Meet our children, hear their stories, and learn about our impact.',
      image: 'https://images.pexels.com/photos/8535230/pexels-photo-8535230.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Fundraising',
      capacity: 200,
      registered: 145,
      price: 'N25,000 per person',
      highlights: ['Dinner & Entertainment', 'Impact Stories', 'Silent Auction', 'Networking']
    },
    {
      id: 2,
      title: 'Community Health Outreach - Abuja',
      date: '2024-04-15',
      time: '09:00',
      location: 'Garki Community Center, Abuja',
      description: 'Free health checkups, vaccinations, and health education for children and families in the community.',
      image: 'https://images.pexels.com/photos/8923182/pexels-photo-8923182.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Healthcare',
      capacity: 150,
      registered: 89,
      price: 'Free',
      highlights: ['Free Health Checkups', 'Vaccinations', 'Health Education', 'Nutrition Counseling']
    },
    {
      id: 3,
      title: 'Girls Tech Workshop',
      date: '2024-04-25',
      time: '10:00',
      location: 'Tabitha Home Learning Center, Lagos',
      description: 'A hands-on technology workshop for girls aged 10-16, focusing on coding, robotics, and digital creativity.',
      image: 'https://images.pexels.com/photos/8923183/pexels-photo-8923183.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Education',
      capacity: 30,
      registered: 28,
      price: 'Free for participants',
      highlights: ['Coding Lessons', 'Robotics', 'Digital Art', 'Tech Career Guidance']
    },
    {
      id: 4,
      title: 'Volunteer Training Session',
      date: '2024-05-05',
      time: '14:00',
      location: 'Tabitha Home Office, Lagos',
      description: 'Comprehensive training session for new volunteers covering our programs, child protection policies, and volunteer guidelines.',
      image: 'https://images.pexels.com/photos/8535292/pexels-photo-8535292.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Volunteer',
      capacity: 25,
      registered: 18,
      price: 'Free',
      highlights: ['Program Overview', 'Child Protection', 'Communication Skills', 'Team Building']
    },
    {
      id: 5,
      title: 'Back-to-School Distribution Event',
      date: '2024-08-30',
      time: '09:00',
      location: 'Various Locations Across Nigeria',
      description: 'Distribution of school supplies, uniforms, and educational materials to children in our Back-to-School program.',
      image: 'https://images.pexels.com/photos/8535309/pexels-photo-8535309.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Education',
      capacity: 200,
      registered: 75,
      price: 'Free for beneficiaries',
      highlights: ['School Supplies', 'Uniforms', 'Books & Materials', 'Celebration Activities']
    },
    {
      id: 6,
      title: 'Corporate Partnership Forum',
      date: '2024-05-20',
      time: '16:00',
      location: 'Four Points by Sheraton, Lagos',
      description: 'An exclusive forum for corporate partners and potential sponsors to learn about collaboration opportunities.',
      image: 'https://images.pexels.com/photos/8535230/pexels-photo-8535230.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Partnership',
      capacity: 50,
      registered: 32,
      price: 'By invitation',
      highlights: ['Partnership Opportunities', 'Impact Presentation', 'Networking', 'Site Visits']
    },
  ];

  const handleRsvp = (event) => {
    setSelectedEvent(event);
    setShowRsvpForm(true);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Fundraising': 'bg-orange-100 text-orange-700',
      'Healthcare': 'bg-green-100 text-green-700',
      'Education': 'bg-blue-100 text-blue-700',
      'Volunteer': 'bg-purple-100 text-purple-700',
      'Partnership': 'bg-teal-100 text-teal-700'
    };
    return colors[category] || 'bg-gray-100 text-gray-700';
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
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Upcoming Events</h1>
            <p className="text-xl text-teal-100 leading-relaxed">
              Join us in our mission to transform lives. Discover upcoming events, 
              training sessions, and opportunities to make a difference.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Join Us at These Events</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From fundraising galas to community outreach, there are many ways to get involved 
              and make a meaningful impact.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={event.id}
                className="bg-white border border-gray-200 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="h-56 overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(event.category)}`}>
                      {event.category}
                    </span>
                    <div className="flex items-center text-gray-500 text-sm">
                      <Users className="w-4 h-4 mr-1" />
                      <span>{event.registered}/{event.capacity}</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {event.title}
                  </h3>

                  <div className="space-y-2 mb-4 text-gray-600">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-2 text-teal-600" />
                      <span className="text-sm">{formatDate(event.date)}</span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-2 text-teal-600" />
                      <span className="text-sm">{event.time} WAT</span>
                    </div>
                    <div className="flex items-start">
                      <MapPin className="w-4 h-4 mr-2 text-teal-600 mt-0.5" />
                      <span className="text-sm">{event.location}</span>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-4 leading-relaxed text-sm">
                    {event.description}
                  </p>

                  {/* Event Highlights */}
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2 text-sm">Event Highlights:</h4>
                    <div className="flex flex-wrap gap-2">
                      {event.highlights.map((highlight, idx) => (
                        <span
                          key={idx}
                          className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="text-sm">
                      <span className="text-gray-500">Entry:</span>
                      <span className="font-semibold text-gray-900 ml-1">{event.price}</span>
                    </div>
                    <button
                      onClick={() => handleRsvp(event)}
                      className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-full text-sm font-medium transition-colors duration-200 inline-flex items-center"
                    >
                      RSVP
                      <ArrowRight className="ml-1 w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-teal-50">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Can't Attend? You Can Still Help!
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Even if you can't join us in person, your support still makes a difference. 
                Consider making a donation or sharing our events with your network.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-medium transition-colors duration-200">
                  Make a Donation
                </button>
                <button className="border-2 border-teal-600 text-teal-600 hover:bg-teal-600 hover:text-white px-8 py-3 rounded-full font-medium transition-colors duration-200">
                  Become a Volunteer
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* RSVP Modal */}
      {showRsvpForm && selectedEvent && (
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
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">RSVP for Event</h3>
              <button
                onClick={() => setShowRsvpForm(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="mb-6">
              <h4 className="font-semibold text-gray-900 mb-1">{selectedEvent.title}</h4>
              <div className="text-sm text-gray-600 space-y-1">
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-2" />
                  <span>{formatDate(selectedEvent.date)}</span>
                </div>
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-2" />
                  <span>{selectedEvent.time} WAT</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span>{selectedEvent.location}</span>
                </div>
              </div>
            </div>
            
            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    First Name *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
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
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  How did you hear about this event?
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent">
                  <option value="">Select an option</option>
                  <option value="website">Website</option>
                  <option value="social-media">Social Media</option>
                  <option value="friend">Friend/Family</option>
                  <option value="email">Email Newsletter</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {selectedEvent.category === 'Volunteer' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Areas of Interest
                  </label>
                  <div className="space-y-2">
                    {['Education Support', 'Healthcare Programs', 'Event Organization', 'Fundraising', 'Administrative Support'].map((area) => (
                      <label key={area} className="flex items-center">
                        <input type="checkbox" className="h-4 w-4 text-teal-600 focus:ring-teal-500 border-gray-300 rounded" />
                        <span className="ml-2 text-sm text-gray-700">{area}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex space-x-4 pt-4">
                <button
                  type="button"
                  onClick={() => setShowRsvpForm(false)}
                  className="flex-1 border-2 border-gray-300 text-gray-700 py-3 px-6 rounded-lg font-medium hover:bg-gray-50 transition-colors duration-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-teal-600 hover:bg-teal-700 text-white py-3 px-6 rounded-lg font-medium transition-colors duration-200"
                >
                  Confirm RSVP
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default Events;