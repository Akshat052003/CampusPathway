import React, { useState, useEffect } from 'react';
import { Bell, Search } from 'lucide-react';
import axios from 'axios';

const Topbar = () => {
  const [student, setStudent] = useState({
    name: 'Loading...',
    profilePhoto: null,
    email: '',
  });

  useEffect(() => {
    const fetchStudentData = async () => {
      try {
        const token = localStorage.getItem('studentToken');
        if (!token) return;

        const res = await axios.get('http://localhost:5000/api/auth/refetch', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const user = res.data;
        setStudent({
          name: user.name || 'Student',
          email: user.email || '',
          profilePhoto: user.profilePhoto
            ? `http://localhost:5000/uploads/profilePhotos/${user.profilePhoto}`
            : null,
        });
      } catch (error) {
        console.error('Error fetching student data:', error);
      }
    };

    fetchStudentData();
  }, []);

  return (
    <div className="w-full bg-white shadow px-4 py-3 flex justify-between items-center sticky top-0 z-40">
      {/* Left: Profile Photo + Welcome */}
      <div className="flex items-center gap-3">
        {student.profilePhoto && (
          <img
            src={student.profilePhoto}
            alt="Student"
            className="w-10 h-10 rounded-full object-cover"
          />
        )}
        <h2 className="text-xl font-semibold text-gray-800">
          Welcome back, <span className="text-blue-600">{student.name}</span> 👋
        </h2>
      </div>

      {/* Center: Search */}
      <div className="flex-1 max-w-md mx-6">
        <div className="relative">
          <input
            type="text"
            placeholder="Search events, clubs, placements..."
            className="w-full pl-10 pr-4 py-2 rounded-md bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <Search className="absolute left-3 top-2.5 text-gray-500" size={18} />
        </div>
      </div>

      {/* Right: Notifications */}
      <div className="flex items-center gap-4">
        <button className="relative p-2 rounded-full hover:bg-blue-100 transition">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
      </div>
    </div>
  );
};

export default Topbar;
