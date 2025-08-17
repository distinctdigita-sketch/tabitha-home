import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Users, Target, Award } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Heart,
      title: 'Compassion',
      description: 'We approach every child with love, empathy, and understanding.',
    },
    {
      icon: Users,
      title: 'Community',
      description: 'We believe in the power of community to create lasting change.',
    },
    {
      icon: Target,
      title: 'Impact',
      description: 'We focus on creating measurable, sustainable impact in children\'s lives.',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We strive for excellence in all our programs and services.',
    },
  ];

  const teamMembers = [
    {
      name: 'Febisola Okonkwo',
      role: 'Founder & Executive Director',
      image: 'https://images.pexels.com/photos/8535292/pexels-photo-8535292.jpeg?auto=compress&cs=tinysrgb&w=400',
      linkedin: '#',
    },
    {
      name: 'Dr. Adaora Nkem',
      role: 'Program Director',
      image: 'https://images.pexels.com/photos/8923183/pexels-photo-8923183.jpeg?auto=compress&cs=tinysrgb&w=400',
      linkedin: '#',
    },
    {
      name: 'Emmanuel Okafor',
      role: 'Community Outreach Manager',
      image: 'https://images.pexels.com/photos/8535230/pexels-photo-8535230.jpeg?auto=compress&cs=tinysrgb&w=400',
      linkedin: '#',
    },
    {
      name: 'Grace Adebayo',
      role: 'Education Coordinator',
      image: 'https://images.pexels.com/photos/8923182/pexels-photo-8923182.jpeg?auto=compress&cs=tinysrgb&w=400',
      linkedin: '#',
    },
  ];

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
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About Tabitha Home</h1>
            <p className="text-xl text-teal-100 leading-relaxed">
              Founded with a vision to transform the lives of vulnerable children in Nigeria, 
              Tabitha Home has been a beacon of hope for over a decade.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <img
                src="https://images.pexels.com/photos/8535309/pexels-photo-8535309.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Children at Tabitha Home"
                className="w-full h-96 object-cover rounded-2xl shadow-lg"
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-teal-600 mb-3">Mission</h3>
                  <p className="text-gray-600 leading-relaxed">
                    To provide vulnerable children in Nigeria with access to quality education, 
                    healthcare, and emotional support, empowering them to break the cycle of 
                    poverty and reach their full potential.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-teal-600 mb-3">Vision</h3>
                  <p className="text-gray-600 leading-relaxed">
                    A Nigeria where every child, regardless of their background, has the 
                    opportunity to thrive in a safe, nurturing environment with access to 
                    education and healthcare.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-20 bg-teal-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Founder</h2>
              <p className="text-lg text-gray-600">
                The visionary behind Tabitha Home's mission
              </p>
            </motion.div>

            <motion.div
              className="bg-white rounded-2xl shadow-lg p-8 md:p-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                <div className="text-center">
                  <img
                    src="https://images.pexels.com/photos/8535292/pexels-photo-8535292.jpeg?auto=compress&cs=tinysrgb&w=400"
                    alt="Febisola Okonkwo"
                    className="w-48 h-48 object-cover rounded-full mx-auto mb-4 shadow-lg"
                  />
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Febisola Okonkwo</h3>
                  <p className="text-teal-600 font-medium">Founder & Executive Director</p>
                </div>
                <div className="md:col-span-2">
                  <p className="text-gray-600 leading-relaxed mb-4">
                    Febisola Okonkwo founded Tabitha Home in 2013 with a simple yet powerful 
                    belief: every child deserves a chance to thrive. With over 15 years of 
                    experience in social work and child advocacy, she has dedicated her life 
                    to improving the welfare of vulnerable children in Nigeria.
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    Under her leadership, Tabitha Home has grown from a small community 
                    initiative to a recognized organization that has impacted the lives of 
                    hundreds of children across multiple communities.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              These core values guide everything we do at Tabitha Home
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-teal-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Team</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Meet the dedicated individuals who make our mission possible
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow duration-300 group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="relative mb-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-32 h-32 object-cover rounded-full mx-auto shadow-md group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-teal-600 font-medium mb-4">{member.role}</p>
                <a
                  href={member.linkedin}
                  className="inline-flex items-center text-gray-600 hover:text-teal-600 transition-colors duration-200"
                >
                  <span className="text-sm">Connect on LinkedIn</span>
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;