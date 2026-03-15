import React from "react";
import { motion } from "framer-motion";
import { FaUserGraduate } from "react-icons/fa";

const ClubMembers = () => {
  const members = [
    {
      id: 1,
      name: "Abhishek Sharma",
      email: "abhishek@univ.edu",
      profilePic: "https://via.placeholder.com/100",
      course: "B.Tech",
      branch: "CSE",
      year: "3rd",
      rollNo: "2110013135007",
    },
    {
      id: 2,
      name: "Anubhav Garg",
      email: "anubhav@univ.edu",
      profilePic: "https://via.placeholder.com/100",
      course: "B.Tech",
      branch: "IT",
      year: "2nd",
      rollNo: "2110013135025",
    },
    {
      id: 3,
      name: "Akshat Giri",
      email: "akshat@univ.edu",
      profilePic: "https://via.placeholder.com/100",
      course: "B.Tech",
      branch: "ECE",
      year: "4th",
      rollNo: "2110013135017",
    },
    {
      id: 4,
      name: "Aayush Somvanshi",
      email: "aayush@univ.edu",
      profilePic: "https://via.placeholder.com/100",
      course: "B.Tech",
      branch: "ME",
      year: "3rd",
      rollNo: "2110013135003",
    },
  ];

  return (
    <div className="min-h-screen py-10 px-4">
      <div className="text-center mb-8">
        <motion.h2
          className="text-3xl font-bold text-indigo-700 mb-2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Club Members
        </motion.h2>
        <motion.p
          className="text-gray-600"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Meet the active members of the club
        </motion.p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {members.map((member, index) => (
          <motion.div
            key={member.id}
            className="bg-white rounded-xl shadow-lg p-4 text-center hover:shadow-2xl transition duration-300"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
          >
            <img
              src={member.profilePic}
              alt={member.name}
              className="w-20 h-20 mx-auto rounded-full border-2 border-indigo-500 mb-4"
            />
            <h3 className="text-lg font-semibold text-indigo-700">{member.name}</h3>
            <p className="text-sm text-gray-600">{member.email}</p>
            <div className="mt-2 text-sm text-gray-700">
              <p><FaUserGraduate className="inline mr-1 text-indigo-500" /> {member.course} - {member.branch}</p>
              <p>Year: {member.year}</p>
              <p>Roll No: {member.rollNo}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ClubMembers;
