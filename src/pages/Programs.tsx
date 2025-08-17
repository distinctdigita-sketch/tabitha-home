import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Laptop, Heart, Users, Calendar, Target } from 'lucide-react';

const Programs = () => {
  const programs = [
    {
      title: 'Back-to-School Program',
      icon: BookOpen,
      description: 'Providing essential school supplies, uniforms, and educational support to ensure children can attend and succeed in school.',
      image: 'https://images.pexels.com/photos/8535309/pexels-photo-8535309.jpeg?auto=compress&cs=tinysrgb&w=800',
      raised: 45000,
      goal: 75000,
      beneficiaries: '150+ Children',
      duration: 'Year-round',
      videos: [
        {
          title: 'Back to School Impact Story',
          url: 'https://www.youtube.com/watch?v=yMFZEe1ul0A',
        }
      ]
    },
    {
      title: 'Girls Tech Initiative',
      icon: Laptop,
      description: 'Empowering young girls with technology skills, digital literacy, and STEM education to prepare them for future opportunities.',
      image: 'https://images.pexels.com/photos/8923183/pexels-photo-8923183.jpeg?auto=compress&cs=tinysrgb&w=800',
      raised: 32000,
      goal: 50000,
      beneficiaries: '80+ Girls',
      duration: '6-month cycles',
      videos: [
        {
          title: 'Girls Tech Program Highlights',
          url: 'https://www.youtube.com/watch?v=KmvgIzSeAnk&t=62s',
        }
      ]
    },
    {
      title: 'Healthcare Support',
      icon: Heart,
      description: 'Ensuring access to basic healthcare services, medical checkups, and health education for vulnerable children.',
      image: 'https://images.pexels.com/photos/8923182/pexels-photo-8923182.jpeg?auto=compress&cs=tinysrgb&w=800',
      raised: 28000,
      goal: 40000,
      beneficiaries: '200+ Children',
      duration: 'Ongoing',
      videos: []
    },
    {
      title: 'Community Outreach',
      icon: Users,
      description: 'Building stronger communities through family support programs, parental education, and community development initiatives.',
      image: 'https://images.pexels.com/photos/8535230/pexels-photo-8535230.jpeg?auto=compress&cs=tinysrgb&w=800',
      raised: 18000,
      goal: 30000,
      beneficiaries: '25+ Communities',
      duration: 'Quarterly',
      videos: []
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
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Programs</h1>
            <p className="text-xl text-teal-100 leading-relaxed">
              Comprehensive initiatives designed to address the diverse needs of vulnerable 
              children and create lasting positive change in their communities.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="space-y-16">
            {programs.map((program, index) => (
              <motion.div
                key={program.title}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
                }`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                {/* Image */}
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <div className="relative">
                    <img
                      src={program.image}
                      alt={program.title}
                      className="w-full h-80 object-cover rounded-2xl shadow-lg"
                    />
                    <div className="absolute top-4 left-4 bg-teal-600 text-white p-3 rounded-full">
                      <program.icon className="w-6 h-6" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className={index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    {program.title}
                  </h2>
                  <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                    {program.description}
                  </p>

                  {/* Program Stats */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                    <div className="bg-teal-50 p-4 rounded-lg text-center">
                      <Target className="w-6 h-6 text-teal-600 mx-auto mb-2" />
                      <p className="text-sm text-gray-600">Beneficiaries</p>
                      <p className="font-bold text-teal-600">{program.beneficiaries}</p>
                    </div>
                    <div className="bg-orange-50 p-4 rounded-lg text-center">
                      <Calendar className="w-6 h-6 text-orange-600 mx-auto mb-2" />
                      <p className="text-sm text-gray-600">Duration</p>
                      <p className="font-bold text-orange-600">{program.duration}</p>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg text-center">
                      <Heart className="w-6 h-6 text-green-600 mx-auto mb-2" />
                      <p className="text-sm text-gray-600">Impact</p>
                      <p className="font-bold text-green-600">High</p>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-6">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-600">Fundraising Progress</span>
                      <span className="text-sm font-medium text-teal-600">
                        ${program.raised.toLocaleString()} / ${program.goal.toLocaleString()}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-gradient-to-r from-teal-500 to-teal-600 h-3 rounded-full transition-all duration-500"
                        style={{ width: `${(program.raised / program.goal) * 100}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {Math.round((program.raised / program.goal) * 100)}% funded
                    </p>
                  </div>

                  {/* Videos */}
                  {program.videos.length > 0 && (
                    <div className="mb-6">
                      <h4 className="text-lg font-semibold text-gray-900 mb-3">Program Videos</h4>
                      {program.videos.map((video) => (
                        <a
                          key={video.title}
                          href={video.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center text-teal-600 hover:text-teal-700 font-medium"
                        >
                          {video.title} →
                        </a>
                      ))}
                    </div>
                  )}

                  {/* CTA Button */}
                  <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-medium transition-colors duration-200">
                    Support This Program
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-teal-600 to-teal-700 text-white">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Support Our Programs
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto text-teal-100">
              Your contribution helps us expand these vital programs and reach 
              even more children in need.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full text-lg font-medium transition-all duration-300 transform hover:scale-105">
                Make a Donation
              </button>
              <button className="border-2 border-white text-white hover:bg-white hover:text-teal-700 px-8 py-4 rounded-full text-lg font-medium transition-all duration-300">
                Become a Partner
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Programs;