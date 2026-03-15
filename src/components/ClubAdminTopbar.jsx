import React, { useState, useEffect } from 'react';
import { Bell, Search } from 'lucide-react';
import axios from 'axios';

const ClubAdminTopbar = () => {
  const [admin, setAdmin] = useState({
    clubName: 'Loading...',
    profilePhoto: null,
    name: '',
    email: ''
  });

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const token = localStorage.getItem('adminToken');
        if (!token) return;
  
        const res = await axios.get('http://localhost:5000/api/auth/refetch', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
  
        const user = res.data;
        setAdmin({
          name: user.name || user.clubName || 'Club Admin',
          email: user.email || '',
          club: user.clubName || '',
          profilePhoto: user.clubLogo 
            ? `http://localhost:5000/uploads/clubLogos/${user.clubLogo}` // adjust if using env vars
            : null,
        });
      } catch (error) {
        console.error('Error fetching admin data:', error);
      }
    };
  
    fetchAdminData();
  }, []);

  return (
    <div className="w-full bg-white shadow px-4 py-3 flex justify-between items-center sticky top-0 z-40">
      {/* Left: Club Logo + Welcome */}
      <div className="flex items-center gap-3">
        {admin.profilePhoto && (
          <img
            src={admin.profilePhoto}
            alt="Club Logo"
            className="w-10 h-10 rounded-full object-cover"
          />
        )}
        <h2 className="text-xl font-semibold text-gray-800">
          Welcome, {admin.club}
        </h2>
      </div>

      {/* Center: Search */}
      <div className="flex-1 max-w-md mx-6">
        <div className="relative">
          <input
            type="text"
            placeholder="Search events, members..."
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

export default ClubAdminTopbar;
