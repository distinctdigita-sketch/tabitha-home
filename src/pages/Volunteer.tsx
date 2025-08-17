import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Users, BookOpen, Calendar, Upload, CheckCircle } from 'lucide-react';

const Volunteer = () => {
  const [formData, setFormData] = useState({
    personalInfo: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      dateOfBirth: '',
      address: '',
      city: '',
      state: '',
    },
    experience: {
      previousVolunteer: '',
      skills: [],
      availability: [],
      commitment: '',
      motivation: '',
    },
    preferences: {
      areas: [],
      location: '',
      transportation: '',
    }
  });

  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 3;

  const volunteerAreas = [
    {
      id: 'education',
      title: 'Education Support',
      description: 'Help with tutoring, homework assistance, and educational activities.',
      icon: BookOpen,
      requirements: ['High school diploma or equivalent', 'Patience with children', 'Basic subject knowledge'],
      timeCommitment: '4-6 hours per week'
    },
    {
      id: 'healthcare',
      title: 'Healthcare Programs',
      description: 'Assist with health screenings, medication distribution, and health education.',
      icon: Heart,
      requirements: ['Medical/nursing background preferred', 'Compassionate nature', 'Attention to detail'],
      timeCommitment: '6-8 hours per week'
    },
    {
      id: 'events',
      title: 'Event Organization',
      description: 'Help plan and execute fundraising events, community outreach, and celebrations.',
      icon: Calendar,
      requirements: ['Organizational skills', 'Event planning experience helpful', 'Team player'],
      timeCommitment: '10-15 hours per month'
    },
    {
      id: 'mentorship',
      title: 'Child Mentorship',
      description: 'Provide one-on-one mentorship and emotional support to children.',
      icon: Users,
      requirements: ['Background check required', 'Strong communication skills', 'Emotional maturity'],
      timeCommitment: '2-3 hours per week'
    },
  ];

  const skillOptions = [
    'Teaching/Tutoring', 'Medical/Healthcare', 'Event Planning', 'Fundraising',
    'Social Media Marketing', 'Photography', 'Writing', 'Translation',
    'Counseling', 'Arts & Crafts', 'Sports/Recreation', 'Technology/IT'
  ];

  const availabilityOptions = [
    'Weekday Mornings', 'Weekday Afternoons', 'Weekday Evenings',
    'Saturday Mornings', 'Saturday Afternoons', 'Saturday Evenings',
    'Sunday Mornings', 'Sunday Afternoons', 'Sunday Evenings'
  ];

  const handleInputChange = (section, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const handleArrayChange = (section, field, value, checked) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: checked
          ? [...prev[section][field], value]
          : prev[section][field].filter(item => item !== value)
      }
    }));
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Volunteer application submitted:', formData);
    // Handle form submission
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
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Become a Volunteer</h1>
            <p className="text-xl text-teal-100 leading-relaxed">
              Join our team of dedicated volunteers and help us create lasting change 
              in the lives of vulnerable children across Nigeria.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Volunteer Opportunities */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Volunteer Opportunities</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose from various ways to contribute your skills and time to our mission
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {volunteerAreas.map((area, index) => (
              <motion.div
                key={area.id}
                className="bg-white border-2 border-gray-100 rounded-2xl p-6 hover:border-teal-200 hover:shadow-lg transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mr-4">
                    <area.icon className="w-6 h-6 text-teal-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{area.title}</h3>
                </div>
                
                <p className="text-gray-600 mb-4">{area.description}</p>
                
                <div className="mb-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Requirements:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {area.requirements.map((req, idx) => (
                      <li key={idx} className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="bg-teal-50 p-3 rounded-lg">
                  <span className="text-sm text-gray-600">Time Commitment: </span>
                  <span className="text-sm font-semibold text-teal-700">{area.timeCommitment}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Volunteer Application Form */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Volunteer Application</h2>
              <p className="text-lg text-gray-600">
                Complete this application to join our volunteer team
              </p>
            </motion.div>

            {/* Progress Bar */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                {[1, 2, 3].map((step) => (
                  <div
                    key={step}
                    className={`flex items-center ${step !== 3 ? 'flex-1' : ''}`}
                  >
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
                        step <= currentStep
                          ? 'bg-teal-600 text-white'
                          : 'bg-gray-200 text-gray-600'
                      }`}
                    >
                      {step}
                    </div>
                    {step !== 3 && (
                      <div
                        className={`flex-1 h-2 mx-4 rounded ${
                          step < currentStep ? 'bg-teal-600' : 'bg-gray-200'
                        }`}
                      />
                    )}
                  </div>
                ))}
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Personal Info</span>
                <span>Experience</span>
                <span>Preferences</span>
              </div>
            </div>

            <motion.div
              className="bg-white rounded-2xl shadow-lg p-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <form onSubmit={handleSubmit}>
                {/* Step 1: Personal Information */}
                {currentStep === 1 && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Personal Information</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          First Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.personalInfo.firstName}
                          onChange={(e) => handleInputChange('personalInfo', 'firstName', e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Last Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.personalInfo.lastName}
                          onChange={(e) => handleInputChange('personalInfo', 'lastName', e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.personalInfo.email}
                          onChange={(e) => handleInputChange('personalInfo', 'email', e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.personalInfo.phone}
                          onChange={(e) => handleInputChange('personalInfo', 'phone', e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Date of Birth *
                        </label>
                        <input
                          type="date"
                          required
                          value={formData.personalInfo.dateOfBirth}
                          onChange={(e) => handleInputChange('personalInfo', 'dateOfBirth', e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          State *
                        </label>
                        <select
                          required
                          value={formData.personalInfo.state}
                          onChange={(e) => handleInputChange('personalInfo', 'state', e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                        >
                          <option value="">Select State</option>
                          <option value="lagos">Lagos</option>
                          <option value="abuja">FCT Abuja</option>
                          <option value="kano">Kano</option>
                          <option value="rivers">Rivers</option>
                          <option value="oyo">Oyo</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Address
                      </label>
                      <textarea
                        rows={3}
                        value={formData.personalInfo.address}
                        onChange={(e) => handleInputChange('personalInfo', 'address', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                        placeholder="Your full address"
                      />
                    </div>
                  </div>
                )}

                {/* Step 2: Experience */}
                {currentStep === 2 && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Experience & Skills</h3>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Have you volunteered before? *
                      </label>
                      <div className="space-y-2">
                        {['Yes', 'No'].map((option) => (
                          <label key={option} className="flex items-center">
                            <input
                              type="radio"
                              name="previousVolunteer"
                              value={option.toLowerCase()}
                              checked={formData.experience.previousVolunteer === option.toLowerCase()}
                              onChange={(e) => handleInputChange('experience', 'previousVolunteer', e.target.value)}
                              className="h-4 w-4 text-teal-600 focus:ring-teal-500 border-gray-300"
                            />
                            <span className="ml-2 text-gray-700">{option}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Skills & Expertise (Select all that apply)
                      </label>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {skillOptions.map((skill) => (
                          <label key={skill} className="flex items-center">
                            <input
                              type="checkbox"
                              checked={formData.experience.skills.includes(skill)}
                              onChange={(e) => handleArrayChange('experience', 'skills', skill, e.target.checked)}
                              className="h-4 w-4 text-teal-600 focus:ring-teal-500 border-gray-300 rounded"
                            />
                            <span className="ml-2 text-sm text-gray-700">{skill}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Availability (Select all that apply)
                      </label>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {availabilityOptions.map((time) => (
                          <label key={time} className="flex items-center">
                            <input
                              type="checkbox"
                              checked={formData.experience.availability.includes(time)}
                              onChange={(e) => handleArrayChange('experience', 'availability', time, e.target.checked)}
                              className="h-4 w-4 text-teal-600 focus:ring-teal-500 border-gray-300 rounded"
                            />
                            <span className="ml-2 text-sm text-gray-700">{time}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Time Commitment *
                      </label>
                      <select
                        required
                        value={formData.experience.commitment}
                        onChange={(e) => handleInputChange('experience', 'commitment', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      >
                        <option value="">Select commitment level</option>
                        <option value="2-4 hours/week">2-4 hours per week</option>
                        <option value="4-8 hours/week">4-8 hours per week</option>
                        <option value="8-12 hours/week">8-12 hours per week</option>
                        <option value="12+ hours/week">12+ hours per week</option>
                        <option value="occasional">Occasional/Event-based</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Why do you want to volunteer with us? *
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={formData.experience.motivation}
                        onChange={(e) => handleInputChange('experience', 'motivation', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                        placeholder="Share your motivation and what you hope to contribute..."
                      />
                    </div>
                  </div>
                )}

                {/* Step 3: Preferences */}
                {currentStep === 3 && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Volunteer Preferences</h3>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Areas of Interest (Select all that apply) *
                      </label>
                      <div className="space-y-3">
                        {volunteerAreas.map((area) => (
                          <label key={area.id} className="flex items-start p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                            <input
                              type="checkbox"
                              checked={formData.preferences.areas.includes(area.id)}
                              onChange={(e) => handleArrayChange('preferences', 'areas', area.id, e.target.checked)}
                              className="h-4 w-4 text-teal-600 focus:ring-teal-500 border-gray-300 rounded mt-1"
                            />
                            <div className="ml-3">
                              <div className="font-medium text-gray-900">{area.title}</div>
                              <div className="text-sm text-gray-600">{area.description}</div>
                            </div>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Preferred Location *
                      </label>
                      <select
                        required
                        value={formData.preferences.location}
                        onChange={(e) => handleInputChange('preferences', 'location', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      >
                        <option value="">Select preferred location</option>
                        <option value="lagos">Lagos</option>
                        <option value="abuja">Abuja</option>
                        <option value="port-harcourt">Port Harcourt</option>
                        <option value="kano">Kano</option>
                        <option value="any">Any location</option>
                        <option value="remote">Remote/Online</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Do you have reliable transportation?
                      </label>
                      <div className="space-y-2">
                        {['Yes, I have my own vehicle', 'Yes, I use public transportation', 'No, I would need assistance', 'Not applicable (remote volunteering)'].map((option) => (
                          <label key={option} className="flex items-center">
                            <input
                              type="radio"
                              name="transportation"
                              value={option}
                              checked={formData.preferences.transportation === option}
                              onChange={(e) => handleInputChange('preferences', 'transportation', e.target.value)}
                              className="h-4 w-4 text-teal-600 focus:ring-teal-500 border-gray-300"
                            />
                            <span className="ml-2 text-sm text-gray-700">{option}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                      <h4 className="font-semibold text-yellow-800 mb-2">Background Check Required</h4>
                      <p className="text-sm text-yellow-700">
                        All volunteers working directly with children must complete a background check. 
                        We will provide instructions after your application is approved.
                      </p>
                    </div>

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <h4 className="font-semibold text-blue-800 mb-2">Document Upload</h4>
                      <p className="text-sm text-blue-700 mb-3">
                        Please upload the following documents (you can also send them via email after submission):
                      </p>
                      <ul className="text-sm text-blue-700 space-y-1">
                        <li>• Valid ID (Driver's License, National ID, or Passport)</li>
                        <li>• Resume or CV</li>
                        <li>• Two references (contact information)</li>
                      </ul>
                      <div className="mt-3 flex items-center justify-center w-full">
                        <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-blue-300 border-dashed rounded-lg cursor-pointer bg-blue-50 hover:bg-blue-100">
                          <div className="flex flex-col items-center justify-center pt-5 pb-6">
                            <Upload className="w-8 h-8 mb-4 text-blue-500" />
                            <p className="mb-2 text-sm text-blue-500">
                              <span className="font-semibold">Click to upload</span> or drag and drop
                            </p>
                            <p className="text-xs text-blue-500">PDF, DOC, DOCX (MAX. 10MB each)</p>
                          </div>
                          <input type="file" className="hidden" multiple accept=".pdf,.doc,.docx" />
                        </label>
                      </div>
                    </div>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex justify-between pt-8 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={prevStep}
                    disabled={currentStep === 1}
                    className={`px-6 py-3 rounded-lg font-medium transition-colors duration-200 ${
                      currentStep === 1
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    Previous
                  </button>
                  
                  {currentStep < totalSteps ? (
                    <button
                      type="button"
                      onClick={nextStep}
                      className="px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-lg font-medium transition-colors duration-200"
                    >
                      Next
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-medium transition-colors duration-200"
                    >
                      Submit Application
                    </button>
                  )}
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Volunteer;