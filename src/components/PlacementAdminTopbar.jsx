import React from 'react';
import { Bell, Search, Plus } from 'lucide-react';

const PlacementAdminTopbar = ({ admin = { name: "Training & Placement Cell", clubName: "Placement Cell" } }) => {
  return (
    <div className="w-full bg-white shadow px-4 py-3 flex justify-between items-center sticky top-0 z-40">

      {/* Left Section: Welcome + Club */}
      <div>
        <h2 className="text-xl font-semibold text-gray-800">Welcome, {admin.clubName}</h2>
        {/* <p className="text-sm text-gray-500">{admin.clubName}</p> */}
      </div>

      {/* Center Section: Search or Action */}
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

      {/* Right Section: Notifications + Action */}
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <button className="relative p-2 rounded-full hover:bg-blue-100">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        {/* Optional: Primary Action Button (like Create Event) */}
        {/* <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-md flex items-center gap-2 transition">
          <Plus size={18} />
          Create Event
        </button> */}
      </div>
    </div>
  );
};

export default PlacementAdminTopbar;
