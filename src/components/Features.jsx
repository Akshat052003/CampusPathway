// src/components/Features.jsx
import React from 'react';
import { motion } from 'framer-motion';
import {
  CalendarDays,
  Users,
  Briefcase,
  Star,
  Lock,
  UserPlus,
  Bell,
} from 'lucide-react';

const features = [
  {
    icon: <CalendarDays className="h-8 w-8 text-indigo-600" />,
    title: 'Event Discovery',
    description: 'Find and register for campus events with ease.',
  },
  {
    icon: <Users className="h-8 w-8 text-indigo-600" />,
    title: 'Club Engagement',
    description: 'Join college clubs and stay connected with activities.',
  },
  {
    icon: <Briefcase className="h-8 w-8 text-indigo-600" />,
    title: 'Placement Portal',
    description: 'Apply for on-campus and off-campus opportunities.',
  },
  {
    icon: <Star className="h-8 w-8 text-indigo-600" />,
    title: 'Student Dashboard',
    description: 'Track applications, registrations, and upcoming events.',
  },
  {
    icon: <Users className="h-8 w-8 text-indigo-600" />,
    title: 'Admin Dashboard',
    description: 'Manage events, placements, and users with complete control.',
  },
  {
    icon: <Lock className="h-8 w-8 text-indigo-600" />,
    title: 'Secure Authentication',
    description: 'OTP-based login and verification for enhanced security.',
  },
  {
    icon: <UserPlus className="h-8 w-8 text-indigo-600" />,
    title: 'Quick Registration',
    description: 'Easy onboarding for students and club admins.',
  },
  {
    icon: <Bell className="h-8 w-8 text-indigo-600" />,
    title: 'Email Notifications',
    description: 'Get instant updates on registrations and new opportunities.',
  },
];

const Features = () => {
  return (
    <section
      id="features"
      className="relative bg-gradient-to-br from-gray-50 via-indigo-50 to-purple-50 py-16 px-6 lg:px-20 overflow-hidden"
    >
      {/* Decorative background circles */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-indigo-100 rounded-full opacity-30 -z-10 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-100 rounded-full opacity-30 -z-10 blur-3xl"></div>

      <div className="max-w-7xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-gray-800 mb-4"
        >
          What CampusPathway Offers
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-gray-600 mb-12"
        >
          Explore the key features that make your campus experience more streamlined and interactive.
        </motion.p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-md p-6 text-left backdrop-blur-md transition-transform duration-300 ease-in-out transform hover:-translate-y-2 hover:shadow-xl hover:bg-indigo-50"
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
