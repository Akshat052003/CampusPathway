import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import {
  FaUserGraduate,
  FaPhoneAlt,
  FaEnvelope,
  FaSchool,
  FaCalendarAlt,
  FaIdCard,
  FaUserCircle,
} from "react-icons/fa";
import { GiGraduateCap } from "react-icons/gi";

export default function StudentProfile() {
  const [student, setStudent] = useState(null);

  useEffect(() => {
    const fetchStudentData = async () => {
      try {
        const token = localStorage.getItem("studentToken");
        if (!token) return;

        const res = await axios.get("http://localhost:5000/api/auth/refetch", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const user = res.data;
        setStudent(user);
      } catch (error) {
        console.error("Error fetching student profile:", error);
      }
    };

    fetchStudentData();
  }, []);

  if (!student) {
    return (
      <div className="flex justify-center items-center min-h-screen text-lg text-gray-600">
        Loading student profile...
      </div>
    );
  }

  const details = [
  { icon: <FaUserGraduate />, label: "Name", value: student.name },
  { icon: <FaEnvelope />, label: "Email", value: student.email },
  { icon: <FaPhoneAlt />, label: "Mobile No.", value: student.phone },              // changed
  { icon: <FaSchool />, label: "Course", value: student.course },
  { icon: <GiGraduateCap />, label: "Branch", value: student.branch },
  { icon: <FaCalendarAlt />, label: "Year", value: student.year },
  { icon: <FaIdCard />, label: "Roll No", value: student.enrollment },              // changed
  { icon: <FaCalendarAlt />, label: "Admission Year", value: student.admissionYear },
  { icon: <FaCalendarAlt />, label: "Passing Out Year", value: student.passingOutYear },
];

  return (
    <div className="min-h-screen flex flex-col items-center py-6 px-4">
      <motion.div
        className="bg-white shadow-2xl rounded-full p-6 mb-6 border-4 border-indigo-300 flex items-center justify-center"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {student.profilePhoto ? (
          <img
            src={`http://localhost:5000/uploads/profilePhotos/${student.profilePhoto}`}
            alt="Student"
            className="w-28 h-28 rounded-full object-cover"
          />
        ) : (
          <FaUserCircle className="text-indigo-500" size={120} />
        )}
      </motion.div>

      <h2 className="text-3xl font-bold text-indigo-700 mb-4">Student Profile</h2>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl w-full"
        initial="hidden"
        animate="visible"
        variants={{
          visible: {
            transition: {
              staggerChildren: 0.15,
            },
          },
        }}
      >
        {details.map((item, index) => (
          <motion.div
            key={index}
            className="bg-white rounded-xl shadow-md p-5 flex items-center gap-4 border-l-8 border-indigo-400 hover:scale-[1.02] transition-transform duration-200"
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <div className="text-indigo-600 text-xl">{item.icon}</div>
            <div>
              <p className="text-sm text-gray-500">{item.label}</p>
              <p className="text-lg font-semibold">{item.value}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
