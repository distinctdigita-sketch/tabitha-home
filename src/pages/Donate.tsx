import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, CreditCard, Gift, Users, Star } from 'lucide-react';

const Donate = () => {
  const [amount, setAmount] = useState(50);
  const [donationType, setDonationType] = useState('monthly');
  const [showRecurringMessage, setShowRecurringMessage] = useState(false);

  const donationAmounts = [25, 50, 100, 250, 500];

  const handleRecurringDonation = () => {
    setShowRecurringMessage(true);
    setTimeout(() => setShowRecurringMessage(false), 5000);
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
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Make a Donation</h1>
            <p className="text-xl text-orange-100 leading-relaxed">
              Every donation, no matter the size, makes a real difference in the life 
              of a vulnerable child. Join our circle of hope today.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Donation Form */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Left Column - Form */}
              <motion.div
                className="bg-white border-2 border-gray-100 rounded-2xl p-8 shadow-lg"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Choose Your Gift</h2>
                
                {/* Donation Type Toggle */}
                <div className="flex bg-gray-100 p-1 rounded-lg mb-6">
                  <button
                    className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                      donationType === 'monthly'
                        ? 'bg-teal-600 text-white'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                    onClick={() => setDonationType('monthly')}
                  >
                    Monthly
                  </button>
                  <button
                    className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                      donationType === 'once'
                        ? 'bg-teal-600 text-white'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                    onClick={() => setDonationType('once')}
                  >
                    One Time
                  </button>
                </div>

                {/* Amount Selection */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Select Amount (USD)
                  </label>
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    {donationAmounts.map((amt) => (
                      <button
                        key={amt}
                        className={`py-3 px-4 rounded-lg border-2 font-medium transition-colors ${
                          amount === amt
                            ? 'border-teal-600 bg-teal-50 text-teal-700'
                            : 'border-gray-200 text-gray-700 hover:border-teal-300'
                        }`}
                        onClick={() => setAmount(amt)}
                      >
                        ${amt}
                      </button>
                    ))}
                  </div>
                  <div className="relative">
                    <span className="absolute left-3 top-3 text-gray-500">$</span>
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(Number(e.target.value))}
                      className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      placeholder="Custom amount"
                    />
                  </div>
                </div>

                {/* Payment Methods */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Method</h3>
                  <div className="space-y-3">
                    <button className="w-full p-4 border-2 border-gray-200 rounded-lg hover:border-teal-300 transition-colors flex items-center justify-center space-x-3">
                      <CreditCard className="w-5 h-5 text-gray-600" />
                      <span className="font-medium">PayPal</span>
                    </button>
                    <button className="w-full p-4 border-2 border-gray-200 rounded-lg hover:border-teal-300 transition-colors flex items-center justify-center space-x-3">
                      <CreditCard className="w-5 h-5 text-gray-600" />
                      <span className="font-medium">Paystack</span>
                    </button>
                    <button className="w-full p-4 border-2 border-gray-200 rounded-lg hover:border-teal-300 transition-colors flex items-center justify-center space-x-3">
                      <CreditCard className="w-5 h-5 text-gray-600" />
                      <span className="font-medium">Flutterwave</span>
                    </button>
                  </div>
                </div>

                {/* Donate Button */}
                <button 
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 px-6 rounded-lg text-lg font-semibold transition-colors duration-200 mb-4"
                  onClick={donationType === 'monthly' ? handleRecurringDonation : undefined}
                >
                  Donate ${amount} {donationType === 'monthly' ? 'Monthly' : 'Now'}
                </button>

                {/* GlobalGiving Integration */}
                <div className="border-t pt-6">
                  <p className="text-sm text-gray-600 mb-4">
                    You can also donate through GlobalGiving for additional payment options:
                  </p>
                  <a
                    href="https://www.globalgiving.org/projects/a-new-year-hope-for-vulnerable-children-in-nigeria/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-teal-600 hover:bg-teal-700 text-white py-3 px-6 rounded-lg font-medium transition-colors duration-200 inline-block text-center"
                  >
                    Donate via GlobalGiving
                  </a>
                </div>
              </motion.div>

              {/* Right Column - Impact Info */}
              <motion.div
                className="space-y-6"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="bg-teal-50 p-6 rounded-2xl">
                  <h3 className="text-xl font-bold text-teal-800 mb-4">Your Impact</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-teal-600 rounded-full flex items-center justify-center">
                        <span className="text-white text-sm font-bold">$25</span>
                      </div>
                      <p className="text-teal-700">Provides school supplies for one child</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-teal-600 rounded-full flex items-center justify-center">
                        <span className="text-white text-sm font-bold">$50</span>
                      </div>
                      <p className="text-teal-700">Covers healthcare checkups for 3 children</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-teal-600 rounded-full flex items-center justify-center">
                        <span className="text-white text-sm font-bold">$100</span>
                      </div>
                      <p className="text-teal-700">Funds tech training for 5 girls</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white border-2 border-gray-100 p-6 rounded-2xl">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    <Gift className="w-6 h-6 text-orange-500 mr-2" />
                    Why Give Monthly?
                  </h3>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-500 mr-2" />
                      Provides steady support for ongoing programs
                    </li>
                    <li className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-500 mr-2" />
                      Helps us plan long-term initiatives
                    </li>
                    <li className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-500 mr-2" />
                      Creates lasting relationships with children
                    </li>
                    <li className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-500 mr-2" />
                      100% tax-deductible
                    </li>
                  </ul>
                </div>

                <div className="bg-orange-50 p-6 rounded-2xl">
                  <h3 className="text-xl font-bold text-orange-800 mb-3">Corporate Partnerships</h3>
                  <p className="text-orange-700 mb-4">
                    Interested in a corporate partnership? We offer various collaboration 
                    opportunities for businesses looking to make a social impact.
                  </p>
                  <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200">
                    Learn About Partnerships
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Recurring Donor Message */}
      {showRecurringMessage && (
        <motion.div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-white rounded-2xl p-8 max-w-md text-center"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
          >
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 text-orange-500" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Welcome to our Circle of Hope!</h3>
            <p className="text-gray-600 leading-relaxed">
              🌟 By becoming a recurring donor, you are giving children at Tabitha Home 
              the gift of stability, love, and opportunity. Your steady support means 
              brighter tomorrows—for every child we serve. Thank you for walking this 
              journey with us. 💛
            </p>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default Donate;