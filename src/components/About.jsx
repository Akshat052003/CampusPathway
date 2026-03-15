import React from 'react';
import { motion } from 'framer-motion';
import { FaUsers, FaCalendarAlt, FaRocket, FaChalkboardTeacher } from 'react-icons/fa';
import campusImage from '../assets/campus.jpg'

const missionItems = [
  {
    icon: <FaUsers className="text-blue-600 text-2xl" />,
    title: 'Fostering Community',
    desc: 'Building stronger connections between students, clubs, and departments.',
  },
  {
    icon: <FaCalendarAlt className="text-blue-600 text-2xl" />,
    title: 'Streamlining Events',
    desc: 'Making event discovery, registration, and management effortless.',
  },
  {
    icon: <FaRocket className="text-blue-600 text-2xl" />,
    title: 'Enhancing Opportunities',
    desc: 'Connecting students with placement opportunities and career resources.',
  },
  {
    icon: <FaChalkboardTeacher className="text-blue-600 text-2xl" />,
    title: 'Skill Development',
    desc: 'Facilitating workshops and training sessions for holistic growth.',
  },
];

const About = () => {
  return (
    <section id="about" className="bg-white py-20 px-4">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-2">About CampusPathway</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Empowering students and faculty at University of Lucknow with a unified platform to manage, discover, and participate in campus life activities.
          </p>
        </motion.div>

        {/* Content */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">

          {/* Image */}
          <motion.div
            className="md:w-1/2"
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <img
              src={campusImage}
              alt="Campus"
              className="rounded-xl shadow-xl w-full max-w-lg mx-auto md:mx-0"
            />
          </motion.div>

          {/* Text Section */}
          <motion.div
            className="md:w-1/2"
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">Our Mission</h3>
            <p className="text-gray-600 mb-6">
              CampusPathway aims to streamline and enhance the college experience by bringing events, clubs, workshops, and placement opportunities onto a single platform that's accessible to all students and faculty.
            </p>

            <div className="space-y-4">
              {missionItems.map((item, index) => (
                <motion.div
                  key={index}
                  className="flex items-start space-x-4"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.2, duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  {item.icon}
                  <div>
                    <h4 className="font-semibold text-gray-800">{item.title}</h4>
                    <p className="text-gray-600 text-sm">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
