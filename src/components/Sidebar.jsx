import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  HomeIcon,
  CalendarCheck,
  Users,
  Briefcase,
  Pencil,
  LogOut,
  Menu,
  User,
} from 'lucide-react';
import axios from 'axios';

const StudentSidebar = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [student, setStudent] = useState({
    name: '',
    email: '',
    profilePhoto: null,
  });

  const navigate = useNavigate();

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

  const navItems = [
    { name: 'Home', to: '/dashboard', icon: <HomeIcon size={20} /> },
    { name: 'My Profile', to: '/dashboard/profile', icon: <HomeIcon size={20} /> },
    { name: 'Explore Events', to: '/events', icon: <CalendarCheck size={20} /> },
    { name: 'Explore Clubs', to: '/clubs', icon: <Users size={20} /> },
    { name: 'Explore Placements', to: '/placements', icon: <Briefcase size={20} /> },
    { name: 'Update Profile', to: '/dashboard/update-profile', icon: <Pencil size={20} /> },
  ];

  return (
    <>
      {/* Mobile toggle button */}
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
        {/* Brand */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-blue-600">CampusPathway</h2>
          <p className="text-md text-gray-500">Student Dashboard</p>
        </div>

        {/* Profile Section */}
        <div className="flex items-center gap-3 mb-6 px-2">
          {student.profilePhoto ? (
            <img
              src={student.profilePhoto}
              alt="Profile"
              className="w-12 h-12 rounded-full object-cover"
            />
          ) : (
            <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
              <User size={25} />
            </div>
          )}
          <div>
            <p className="text-md font-semibold">{student.name}</p>
            <p className="text-sm text-gray-500">{student.email}</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-4">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 p-2 rounded-lg text-md font-medium transition hover:bg-blue-100 ${
                  isActive ? 'bg-blue-200 text-blue-800 font-semibold' : 'text-gray-700'
                }`
              }
            >
              {item.icon}
              {item.name}
            </NavLink>
          ))}
          <button
            onClick={() => {
              navigate('/');
            }}
            className="flex items-center gap-3 p-2 mt-16 text-md bg-red-500 text-white hover:bg-red-400 rounded-lg"
          >
            <LogOut size={20} />
            Exit Dashboard
          </button>
        </nav>
      </div>
    </>
  );
};

export default StudentSidebar;
