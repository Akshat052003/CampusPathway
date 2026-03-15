import React from "react";
import { motion } from "framer-motion";

const ClubProfile = () => {
  // Dummy data for now
  const clubData = {
    name: "Tech Club",
    email: "techclub@university.edu",
    logoUrl: "https://via.placeholder.com/120x120.png?text=Logo",
    description: "We are a group of tech enthusiasts passionate about innovation, coding, and organizing tech events on campus."
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 py-10 px-4">
      <div className="max-w-xl mx-auto bg-white rounded-xl shadow-md p-8 text-center">
        <motion.img
          src={clubData.logoUrl}
          alt="Club Logo"
          className="w-28 h-28 mx-auto rounded-full border-4 border-indigo-500 mb-4"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
        />
        <motion.h2
          className="text-2xl font-bold text-indigo-700 mb-2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {clubData.name}
        </motion.h2>
        <motion.p
          className="text-gray-600 text-sm mb-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          {clubData.email}
        </motion.p>
        <motion.p
          className="text-gray-700 text-sm italic mt-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          {clubData.description}
        </motion.p>
      </div>
    </div>
  );
};

export default ClubProfile;
