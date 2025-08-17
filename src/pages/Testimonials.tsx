import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Star, Heart, Users } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Monthly Donor',
      category: 'donor',
      image: 'https://images.pexels.com/photos/8535292/pexels-photo-8535292.jpeg?auto=compress&cs=tinysrgb&w=400',
      text: "Sponsoring Amara through Tabitha Home has been one of the most rewarding experiences of my life. Seeing her progress from struggling with basic reading to becoming the top student in her class fills my heart with joy. The regular updates and photos keep me connected to her journey, and I feel like I'm making a real difference.",
      rating: 5,
      location: 'London, UK',
      duration: '2 years'
    },
    {
      id: 2,
      name: 'Dr. Michael Chen',
      role: 'Healthcare Volunteer',
      category: 'volunteer',
      image: 'https://images.pexels.com/photos/8535230/pexels-photo-8535230.jpeg?auto=compress&cs=tinysrgb&w=400',
      text: "As a pediatric doctor, volunteering with Tabitha Home's healthcare programs has been incredibly fulfilling. The organization's dedication to child welfare and the systematic approach to healthcare delivery impressed me from day one. Every child we treat receives not just medical care, but genuine love and attention.",
      rating: 5,
      location: 'Lagos, Nigeria',
      duration: '18 months'
    },
    {
      id: 3,
      name: 'Kemi Adebayo',
      role: 'Former Beneficiary, Now University Student',
      category: 'beneficiary',
      image: 'https://images.pexels.com/photos/8923183/pexels-photo-8923183.jpeg?auto=compress&cs=tinysrgb&w=400',
      text: "Tabitha Home changed my life completely. When I joined the Girls Tech Initiative at 14, I had never touched a computer. Now I'm studying Computer Science at the University of Lagos on a scholarship. The skills, confidence, and mentorship I received opened doors I never knew existed. I'm forever grateful.",
      rating: 5,
      location: 'Lagos, Nigeria',
      duration: 'Graduate'
    },
    {
      id: 4,
      name: 'Jennifer Martinez',
      role: 'Corporate Partner',
      category: 'partner',
      image: 'https://images.pexels.com/photos/8923182/pexels-photo-8923182.jpeg?auto=compress&cs=tinysrgb&w=400',
      text: "Partnering with Tabitha Home has been a transformative experience for our company. Their transparency, professionalism, and genuine impact made the decision easy. Our employees are more engaged knowing their workplace supports such meaningful work, and the impact reports show exactly how our contributions are making a difference.",
      rating: 5,
      location: 'New York, USA',
      duration: '3 years'
    },
    {
      id: 5,
      name: 'Emmanuel Okafor',
      role: 'Long-term Volunteer',
      category: 'volunteer',
      image: 'https://images.pexels.com/photos/8535230/pexels-photo-8535230.jpeg?auto=compress&cs=tinysrgb&w=400',
      text: "I started volunteering with Tabitha Home during my university days and haven't stopped since. The organization has grown tremendously, but the core values remain the same - genuine care for every child. Working with Febisola and the team has taught me so much about community service and leadership.",
      rating: 5,
      location: 'Abuja, Nigeria',
      duration: '5 years'
    },
    {
      id: 6,
      name: 'Lisa Thompson',
      role: 'Recurring Donor',
      category: 'donor',
      image: 'https://images.pexels.com/photos/8535292/pexels-photo-8535292.jpeg?auto=compress&cs=tinysrgb&w=400',
      text: "I've been supporting Tabitha Home for three years now, and what sets them apart is their commitment to transparency and relationship building. I receive regular updates, photos, and stories that show exactly how my monthly donations are being used. It's not just charity - it's building lasting relationships with the children.",
      rating: 5,
      location: 'Toronto, Canada',
      duration: '3 years'
    },
    {
      id: 7,
      name: 'Fatima Hassan',
      role: 'Program Beneficiary',
      category: 'beneficiary',
      image: 'https://images.pexels.com/photos/8923182/pexels-photo-8923182.jpeg?auto=compress&cs=tinysrgb&w=400',
      text: "The healthcare program saved my little brother's life. When he was diagnosed with a serious condition, Tabitha Home not only provided medical support but also emotional support for our entire family. They connected us with specialist doctors and covered all the treatment costs. Today, my brother is healthy and thriving in school.",
      rating: 5,
      location: 'Kano, Nigeria',
      duration: 'Ongoing'
    },
    {
      id: 8,
      name: 'David Park',
      role: 'Tech Skills Mentor',
      category: 'volunteer',
      image: 'https://images.pexels.com/photos/8535230/pexels-photo-8535230.jpeg?auto=compress&cs=tinysrgb&w=400',
      text: "Teaching coding to girls in the Girls Tech Initiative has been one of my most rewarding volunteer experiences. These young women are incredibly bright and motivated. Seeing them build their first apps and websites, and knowing some have gone on to tech careers, makes every weekend I spend teaching absolutely worthwhile.",
      rating: 5,
      location: 'San Francisco, USA',
      duration: '2 years (remote)'
    }
  ];

  const stats = [
    { label: 'Happy Donors', value: '500+', icon: Heart },
    { label: 'Active Volunteers', value: '150+', icon: Users },
    { label: 'Success Stories', value: '200+', icon: Star },
    { label: 'Partner Organizations', value: '25+', icon: Users }
  ];

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'donor':
        return Heart;
      case 'volunteer':
        return Users;
      case 'beneficiary':
        return Star;
      case 'partner':
        return Users;
      default:
        return Quote;
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'donor':
        return 'bg-orange-100 text-orange-700';
      case 'volunteer':
        return 'bg-teal-100 text-teal-700';
      case 'beneficiary':
        return 'bg-green-100 text-green-700';
      case 'partner':
        return 'bg-blue-100 text-blue-700';
      default:
        return 'bg-gray-100 text-gray-700';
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
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Stories of Impact</h1>
            <p className="text-xl text-teal-100 leading-relaxed">
              Hear from the donors, volunteers, beneficiaries, and partners who make 
              our mission possible. Their stories inspire us every day.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-teal-600" />
                </div>
                <div className="text-3xl font-bold text-teal-600 mb-2">{stat.value}</div>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What People Say</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Read testimonials from our community of supporters, volunteers, and beneficiaries
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => {
              const CategoryIcon = getCategoryIcon(testimonial.category);
              
              return (
                <motion.div
                  key={testimonial.id}
                  className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  {/* Quote Icon */}
                  <div className="flex justify-between items-start mb-4">
                    <Quote className="w-8 h-8 text-teal-200" />
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(testimonial.category)}`}>
                      {testimonial.category.charAt(0).toUpperCase() + testimonial.category.slice(1)}
                    </span>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>

                  {/* Testimonial Text */}
                  <blockquote className="text-gray-700 leading-relaxed mb-6 italic">
                    "{testimonial.text}"
                  </blockquote>

                  {/* Author Info */}
                  <div className="flex items-center">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover mr-4"
                    />
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                      <p className="text-sm text-gray-600">{testimonial.role}</p>
                      <div className="flex items-center text-xs text-gray-500 mt-1">
                        <span>{testimonial.location}</span>
                        <span className="mx-2">•</span>
                        <span>{testimonial.duration}</span>
                      </div>
                    </div>
                    <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                      <CategoryIcon className="w-4 h-4 text-gray-600" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Success Story */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <motion.div
              className="bg-gradient-to-r from-teal-50 to-orange-50 rounded-2xl p-8 md:p-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Success Story</h2>
                <p className="text-lg text-gray-600">A transformation that shows the power of community support</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div>
                  <img
                    src="https://images.pexels.com/photos/8923183/pexels-photo-8923183.jpeg?auto=compress&cs=tinysrgb&w=600"
                    alt="Success story"
                    className="w-full h-80 object-cover rounded-xl shadow-lg"
                  />
                </div>
                <div>
                  <Quote className="w-12 h-12 text-teal-300 mb-4" />
                  <blockquote className="text-lg text-gray-700 leading-relaxed mb-6 italic">
                    "When I was 12, I thought my dreams of becoming an engineer were impossible. 
                    My family couldn't afford my school fees, and I was about to drop out. 
                    Then Tabitha Home stepped in. They didn't just pay my fees - they believed 
                    in me, provided mentorship, and connected me with role models. Today, I'm 
                    in my final year of Engineering at the University of Lagos, and I mentor 
                    other girls in the program. Tabitha Home doesn't just change individual 
                    lives - they transform entire communities."
                  </blockquote>
                  <div className="flex items-center">
                    <img
                      src="https://images.pexels.com/photos/8923183/pexels-photo-8923183.jpeg?auto=compress&cs=tinysrgb&w=100"
                      alt="Blessing Okoro"
                      className="w-16 h-16 rounded-full object-cover mr-4"
                    />
                    <div>
                      <h4 className="font-bold text-gray-900">Blessing Okoro</h4>
                      <p className="text-gray-600">Engineering Student & Volunteer Mentor</p>
                      <p className="text-sm text-gray-500">Lagos, Nigeria • Program Graduate</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-teal-600 to-teal-700 text-white">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Be Part of Our Story
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto text-teal-100">
              Join the thousands of people who are making a difference in the lives 
              of vulnerable children. Your story could be featured next.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full text-lg font-medium transition-all duration-300 transform hover:scale-105">
                Start Your Impact Story
              </button>
              <button className="border-2 border-white text-white hover:bg-white hover:text-teal-700 px-8 py-4 rounded-full text-lg font-medium transition-all duration-300">
                Share Your Testimonial
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;