import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  Home,
  PlusCircle,
  CalendarDays,
  Users,
  Pencil,
  LogOut,
  Menu,
  UserCircle
} from 'lucide-react';
import axios from 'axios';

const ClubAdminSidebar = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [admin, setAdmin] = useState({
    name: '',
    email: '',
    club: '',
    profilePhoto: null,
  });
  const navigate = useNavigate();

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

  const navItems = [
    { name: 'Dashboard Home', to: '/admin/clubAdminDashboard', icon: <Home size={20} /> },
    { name: 'Create Events', to: '/admin/clubAdminDashboard/create-event', icon: <PlusCircle size={20} /> },
    { name: 'Club Events', to: '/admin/clubadmindashboard/club-events', icon: <CalendarDays size={20} /> },
    { name: 'Manage Events', to: '/admin/clubAdminDashboard/manage-events', icon: <PlusCircle size={20} /> },
    { name: 'Club Members', to: '/admin/clubadmindashboard/club-members', icon: <Users size={20} /> },
    { name: 'Club Profile', to: '/admin/clubadmindashboard/club-profile', icon: <Users size={20} /> },
    { name: 'Update Profile', to: '/admin/clubadmindashboard/update-profile', icon: <Pencil size={20} /> },
  ];

  return (
    <>
      <div className="md:hidden fixed top-2 left-2 z-50">
        <button onClick={() => setIsOpen(!isOpen)} className="p-2 bg-white shadow rounded">
          <Menu />
        </button>
      </div>

      <div
        className={`bg-white shadow-md h-screen p-4 transition-all z-40 fixed md:relative top-0 left-0 ${
          isOpen ? 'w-64' : 'w-0 overflow-hidden'
        } md:w-64`}
      >
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-purple-600">CampusPathway</h2>
          <p className="text-md text-gray-500">Admin Dashboard</p>
        </div>

        <div className="flex items-center gap-3 mb-6 px-2">
          {admin.profilePhoto ? (
            <img
              src={admin.profilePhoto}
              alt="Profile"
              className="w-14 h-14 rounded-full object-cover"
            />
          ) : (
            <div className="text-purple-600 rounded-full flex items-center justify-center">
              <UserCircle size={28} />
            </div>
          )}
          <div>
            <p className="text-md font-semibold">{admin.club}</p>
            <p className="text-sm text-gray-500">{admin.email}</p>
          </div>
        </div>

        <nav className="flex flex-col gap-4">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 p-2 rounded-lg text-md font-medium transition hover:bg-purple-100 ${
                  isActive ? 'bg-purple-200 text-purple-800 font-semibold' : 'text-gray-700'
                }`
              }
            >
              {item.icon}
              {item.name}
            </NavLink>
          ))}
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-3 p-2 mt-16 text-md bg-red-500 text-white hover:bg-red-400 rounded-lg"
          >
            <LogOut size={20} /> Exit Dashboard
          </button>
        </nav>
      </div>
    </>
  );
};

export default ClubAdminSidebar;
