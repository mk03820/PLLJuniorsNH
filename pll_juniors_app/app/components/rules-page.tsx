
'use client';

import { motion } from 'framer-motion';
import { Shield, Users, Clock, Ruler, AlertCircle, CheckCircle } from 'lucide-react';
import { rulesContent } from '@/lib/data';

const rulesSections = [
  {
    id: 'gamePlay',
    title: 'Game Play',
    icon: Users,
    color: 'from-blue-500 to-blue-600'
  },
  {
    id: 'equipment',
    title: 'Equipment',
    icon: Shield,
    color: 'from-green-500 to-green-600'
  },
  {
    id: 'fieldDimensions',
    title: 'Field Dimensions',
    icon: Ruler,
    color: 'from-purple-500 to-purple-600'
  },
  {
    id: 'gameTimings',
    title: 'Game Timings',
    icon: Clock,
    color: 'from-red-500 to-red-600'
  }
];

export function RulesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-red-600 via-red-700 to-gray-900 text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <Shield className="h-16 w-16 chaos-yellow mx-auto mb-6" />
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              <span className="chaos-yellow">Rules</span> & Regulations
            </h1>
            <p className="text-xl md:text-2xl mb-6">PLL Play Unified Youth Sixes</p>
            <p className="text-lg text-gray-200 max-w-3xl mx-auto">
              Official rules based on World Lacrosse Sixes standards, modified for youth development and safety
            </p>
          </motion.div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Important Notice */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-8"
        >
          <div className="flex items-start space-x-3">
            <AlertCircle className="h-6 w-6 text-yellow-600 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="text-lg font-semibold text-yellow-800 mb-2">Important Note</h3>
              <p className="text-yellow-700">
                The PLL defers to World Lacrosse Sixes Official Playing Rules as the primary ruleset. 
                These rules are currently used for all international sixes competitions and will be used for the 2028 Olympics. 
                The following is a summary with additional PLL modifications for youth leagues.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Rules Sections */}
        <div className="space-y-8">
          {rulesSections.map((section, index) => {
            const Icon = section.icon;
            const content = rulesContent[section.id as keyof typeof rulesContent];
            
            return (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className="bg-white rounded-lg shadow-lg overflow-hidden"
              >
                <div className={`bg-gradient-to-r ${section.color} p-6`}>
                  <div className="flex items-center space-x-3">
                    <Icon className="h-8 w-8 text-white" />
                    <h2 className="text-2xl font-bold text-white">{content.title}</h2>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {content.content.map((rule, ruleIndex) => (
                      <motion.div
                        key={ruleIndex}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: (index * 0.2) + (ruleIndex * 0.1) }}
                        className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                      >
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{rule}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Safety First Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-12 bg-gradient-to-r from-green-500 to-green-600 rounded-lg p-8 text-white text-center"
        >
          <Shield className="h-12 w-12 mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-4">Safety First</h3>
          <p className="text-lg mb-4">
            The ultimate goal of these rules is to ensure a fun and safe environment for all involved.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            <div>
              <h4 className="font-semibold mb-2">No Body Checking</h4>
              <p className="text-sm text-green-100">Focus on skill development over physical contact</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Proper Equipment</h4>
              <p className="text-sm text-green-100">All required safety gear must be worn</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Fair Play</h4>
              <p className="text-sm text-green-100">Sportsmanship and respect for all participants</p>
            </div>
          </div>
        </motion.div>

        {/* Contact for Questions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          className="mt-8 bg-gray-800 rounded-lg p-6 text-center text-white"
        >
          <h3 className="text-xl font-semibold mb-2">Questions about the Rules?</h3>
          <p className="text-gray-300 mb-4">
            Contact us for clarification on any rules or regulations
          </p>
          <a
            href="mailto:plljuniorsnh@gmail.com"
            className="inline-flex items-center space-x-2 bg-yellow-400 hover:bg-yellow-500 text-black px-6 py-3 rounded-lg font-medium transition-colors duration-300"
          >
            <span>Email Us</span>
          </a>
        </motion.div>
      </div>
    </div>
  );
}
