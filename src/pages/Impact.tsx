import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';
import { Users, Heart, BookOpen, Award, MapPin, Calendar, Target, TrendingUp } from 'lucide-react';

const Impact = () => {
  const [statsRef, statsInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const mainStats = [
    { icon: Users, label: 'Children Supported', value: 64, suffix: '', description: 'Vulnerable children receiving direct support' },
    { icon: Award, label: 'Years of Service', value: 11, suffix: '', description: 'Dedicated years of community impact' },
    { icon: Heart, label: 'Volunteers Engaged', value: 150, suffix: '+', description: 'Active volunteers making a difference' },
    { icon: BookOpen, label: 'Communities Reached', value: 25, suffix: '+', description: 'Communities across Nigeria served' },
  ];

  const impactAreas = [
    {
      title: 'Education Impact',
      stats: [
        { label: 'School Enrollment Rate', value: 95, suffix: '%' },
        { label: 'Literacy Improvement', value: 78, suffix: '%' },
        { label: 'School Supplies Provided', value: 500, suffix: '+' },
      ],
      description: 'Ensuring every child has access to quality education and learning materials.',
      image: 'https://images.pexels.com/photos/8535309/pexels-photo-8535309.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'Healthcare Impact',
      stats: [
        { label: 'Health Checkups', value: 300, suffix: '+' },
        { label: 'Vaccination Coverage', value: 92, suffix: '%' },
        { label: 'Nutrition Programs', value: 12, suffix: '' },
      ],
      description: 'Providing essential healthcare services and promoting healthy lifestyles.',
      image: 'https://images.pexels.com/photos/8923182/pexels-photo-8923182.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'Technology & Skills',
      stats: [
        { label: 'Girls in Tech Program', value: 80, suffix: '+' },
        { label: 'Digital Literacy Rate', value: 85, suffix: '%' },
        { label: 'Skills Training Sessions', value: 45, suffix: '' },
      ],
      description: 'Empowering children with 21st-century skills and technology access.',
      image: 'https://images.pexels.com/photos/8923183/pexels-photo-8923183.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
  ];

  const yearlyProgress = [
    { year: '2019', children: 15, communities: 5, programs: 2 },
    { year: '2020', children: 25, communities: 8, programs: 3 },
    { year: '2021', children: 35, communities: 12, programs: 4 },
    { year: '2022', children: 45, communities: 18, programs: 5 },
    { year: '2023', children: 58, communities: 22, programs: 6 },
    { year: '2024', children: 64, communities: 25, programs: 7 },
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
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Impact</h1>
            <p className="text-xl text-teal-100 leading-relaxed">
              See the real-world difference your support makes in the lives of 
              vulnerable children across Nigeria.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Statistics */}
      <section className="py-20 bg-white" ref={statsRef}>
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Impact by the Numbers
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              These numbers represent real lives transformed through your generosity and support
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {mainStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center bg-white p-8 rounded-2xl shadow-lg border-2 border-gray-100 hover:shadow-xl transition-shadow duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="w-20 h-20 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <stat.icon className="w-10 h-10 text-teal-600" />
                </div>
                <div className="text-4xl font-bold text-teal-600 mb-2">
                  {statsInView && (
                    <CountUp
                      end={stat.value}
                      duration={2.5}
                      suffix={stat.suffix}
                    />
                  )}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{stat.label}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{stat.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Areas */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Areas of Impact
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our comprehensive approach addresses multiple aspects of child development
            </p>
          </motion.div>

          <div className="space-y-20">
            {impactAreas.map((area, index) => (
              <motion.div
                key={area.title}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
                }`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <img
                    src={area.image}
                    alt={area.title}
                    className="w-full h-80 object-cover rounded-2xl shadow-lg"
                  />
                </div>

                <div className={index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{area.title}</h3>
                  <p className="text-gray-600 mb-8 leading-relaxed">{area.description}</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {area.stats.map((stat, statIndex) => (
                      <div key={stat.label} className="text-center bg-white p-4 rounded-xl shadow-md">
                        <div className="text-2xl font-bold text-teal-600 mb-1">
                          <CountUp
                            end={stat.value}
                            duration={2}
                            suffix={stat.suffix}
                            enableScrollSpy
                            scrollSpyOnce
                          />
                        </div>
                        <p className="text-sm text-gray-600 font-medium">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Yearly Progress */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Growth Over Time
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              See how we've expanded our reach and impact since our founding
            </p>
          </motion.div>

          <motion.div
            className="bg-gradient-to-r from-teal-50 to-orange-50 p-8 rounded-2xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {yearlyProgress.map((year, index) => (
                <motion.div
                  key={year.year}
                  className="text-center bg-white p-6 rounded-xl shadow-lg"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="text-lg font-bold text-teal-600 mb-3">{year.year}</div>
                  <div className="space-y-2">
                    <div>
                      <div className="text-2xl font-bold text-gray-900">{year.children}</div>
                      <div className="text-xs text-gray-600">Children</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-orange-600">{year.communities}</div>
                      <div className="text-xs text-gray-600">Communities</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-green-600">{year.programs}</div>
                      <div className="text-xs text-gray-600">Programs</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 bg-teal-50">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Stories of Transformation
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Behind every number is a story of hope, resilience, and transformation
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: 'Amara\'s Journey',
                description: 'From struggling with basic literacy to becoming the top student in her class, Amara\'s transformation showcases the power of educational support.',
                metric: '95% improvement in reading',
                image: 'https://images.pexels.com/photos/8535292/pexels-photo-8535292.jpeg?auto=compress&cs=tinysrgb&w=400',
              },
              {
                name: 'Tech Stars Program',
                description: 'Our Girls Tech Initiative has produced 15 young programmers who are now mentoring other children in their communities.',
                metric: '15 new tech mentors',
                image: 'https://images.pexels.com/photos/8923183/pexels-photo-8923183.jpeg?auto=compress&cs=tinysrgb&w=400',
              },
              {
                name: 'Community Health',
                description: 'Regular health checkups and nutrition programs have reduced illness rates by 60% among program participants.',
                metric: '60% reduction in illness',
                image: 'https://images.pexels.com/photos/8923182/pexels-photo-8923182.jpeg?auto=compress&cs=tinysrgb&w=400',
              },
            ].map((story, index) => (
              <motion.div
                key={story.name}
                className="bg-white rounded-2xl shadow-lg overflow-hidden"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={story.image}
                    alt={story.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{story.name}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{story.description}</p>
                  <div className="bg-teal-100 p-3 rounded-lg">
                    <div className="flex items-center">
                      <TrendingUp className="w-5 h-5 text-teal-600 mr-2" />
                      <span className="text-teal-700 font-semibold">{story.metric}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Impact;