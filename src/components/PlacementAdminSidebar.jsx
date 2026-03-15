// src/components/PlacementAdminSidebar.jsx
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  Home,
  PlusCircle,
  CalendarDays,
  Users,
  ClipboardList,
  Pencil,
  LogOut,
  Menu,
  UserCircle
} from 'lucide-react';

const PlacementAdminSidebar = () => {
  const [isOpen, setIsOpen] = useState(true);

  const admin = {
    name: 'Training & Placement Cell',
    email: 'placement@example.com',
    profilePhoto: null,
  };

  const navItems = [
    { name: 'Dashboard Home', to: '/admin/placementDashboard', icon: <Home size={20} /> },
    { name: 'Create Drive', to: '/admin/placementadmindashboard/create-drive', icon: <PlusCircle size={20} /> },
    { name: 'Manage Drives', to: '/admin/placementadminDashboard/manage-drives', icon: <ClipboardList size={20} /> },
    { name: 'Created Drives', to: '/admin/placementadmindashboard/created-drives', icon: <CalendarDays size={20} /> },
      { name: 'Applicants', to: '/admin/placementadminDashboard/applicants', icon: <Users size={20} /> },
    { name: 'Create Events', to: '/admin/placementadminDashboard/create-event', icon: <PlusCircle size={20} /> },
    { name: 'Manage Events', to: '/admin/placementadminDashboard/manage-events', icon: <CalendarDays size={20} /> },
    { name: 'Cell Members', to: '/admin/placementadminDashboard/cell-members', icon: <Users size={20} /> },
    { name: 'Placement Profile', to: '/admin/placementadminDashboard/profile', icon: <UserCircle size={20} /> },
    { name: 'Update Profile', to: '/admin/placementadminDashboard/update-profile', icon: <Pencil size={20} /> },
  ];

  const handleLogout = () => {
    window.location.href = '/';
  };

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
          <h2 className="text-2xl font-bold text-blue-600">CampusPathway</h2>
          <p className="text-md text-gray-500">Placement Cell Dashboard</p>
        </div>

        <div className="flex items-center gap-3 mb-6 px-2">
          {admin.profilePhoto ? (
            <img
              src={admin.profilePhoto}
              alt="Profile"
              className="w-14 h-14 rounded-full object-cover"
            />
          ) : (
            <div className="text-blue-600 rounded-full flex items-center justify-center">
              <UserCircle size={28} />
            </div>
          )}
          <div>
            <p className="text-md font-semibold">{admin.name}</p>
            <p className="text-sm text-gray-500">{admin.email}</p>
          </div>
        </div>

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
            onClick={handleLogout}
            className="flex items-center gap-3 p-2 mt-10 text-md bg-red-500 text-white hover:bg-red-400 rounded-lg"
          >
            <LogOut size={20} /> Exit Dashboard
          </button>
        </nav>
      </div>
    </>
  );
};

export default PlacementAdminSidebar;
