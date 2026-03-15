import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  const [userLoggedIn, setUserLoggedIn] = useState(false);
  const [dashboardLink, setDashboardLink] = useState('/');

  useEffect(() => {
    const checkAuth = () => {
      let student = null;
      let admin = null;

      try {
        const studentRaw = localStorage.getItem('studentInfo');
        if (studentRaw && studentRaw !== 'undefined') {
          student = JSON.parse(studentRaw);
        }
      } catch (err) {
        console.error('Invalid studentInfo JSON:', err);
      }

      try {
        const adminRaw = localStorage.getItem('adminInfo');
        if (adminRaw && adminRaw !== 'undefined') {
          admin = JSON.parse(adminRaw);
        }
      } catch (err) {
        console.error('Invalid adminInfo JSON:', err);
      }

      if (student) {
        setUserLoggedIn(true);
        setDashboardLink('/dashboard');
      } else if (admin) {
        setUserLoggedIn(true);
        if (admin.clubName === 'Training and Placement Cell') {
          setDashboardLink('/admin/placementadmindashboard');
        } else {
          setDashboardLink('/admin/clubadmindashboard');
        }
      } else {
        setUserLoggedIn(false);
        setDashboardLink('/');
      }
    };

    checkAuth();

    // Poll every 500ms to watch for login/logout in same tab
    const interval = setInterval(checkAuth, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-[90vh] w-full bg-gradient-to-br from-[#E0ECF8] to-[#F8FAFC] text-[#111827] flex items-center justify-center px-6">
      <div className="max-w-4xl text-center z-10">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-4xl md:text-6xl font-extrabold leading-tight"
        >
          Welcome to <span className="text-blue-600">CampusPathway</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="mt-4 text-lg md:text-xl text-zinc-800"
        >
          One platform for all your college events, workshops, clubs, and placement opportunities at University of Lucknow.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-8 flex justify-center gap-4 flex-wrap"
        >
          {userLoggedIn ? (
            <Link
              to={dashboardLink}
              className="bg-blue-600 text-white px-6 py-3 rounded-full text-lg font-semibold hover:bg-blue-500 transition duration-300 shadow"
            >
              Explore Your Dashboard
            </Link>
          ) : (
            <>
              <a
                href="/register/student"
                className="bg-blue-600 text-white px-6 py-3 rounded-full text-lg font-semibold hover:bg-blue-500 transition duration-300 shadow"
              >
                Register as Student
              </a>

              <a
                href="/register/admin"
                className="bg-emerald-500 text-white px-6 py-3 rounded-full text-lg font-semibold hover:bg-emerald-400 transition duration-300 shadow"
              >
                Register as Admin
              </a>

              <a
                href="/login"
                className="border border-blue-600 text-blue-600 px-6 py-3 rounded-full text-lg font-semibold hover:bg-blue-100 transition duration-300 shadow"
              >
                Login
              </a>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default HeroSection;
