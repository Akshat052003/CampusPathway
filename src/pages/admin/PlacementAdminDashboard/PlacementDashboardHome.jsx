// src/components/PlacementDashboardHome.jsx
import React from 'react';
import { Briefcase, CalendarDays, ToggleLeft } from 'lucide-react';

const dummyDrives = [
  { id: 1, title: 'TCS NQT 2025', date: '2025-07-15', status: 'Open' },
  { id: 2, title: 'Infosys Drive', date: '2025-06-10', status: 'Open' },
];

const dummyEvents = [
  { id: 1, title: 'Resume Building Workshop', date: '2025-06-08', mode: 'Online' },
  { id: 2, title: 'Group Discussion Round', date: '2025-06-12', mode: 'Offline' },
];

const PlacementDashboardHome = () => {
  return (
    <div className="p-4 md:p-8 w-full">
      {/* <h1 className="text-2xl md:text-3xl font-bold text-blue-700 mb-6">Welcome, Placement Admin</h1> */}

      {/* Your Placement Drives */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Your Upcoming Placement Drives</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {dummyDrives.map((drive) => (
            <div key={drive.id} className="bg-gradient-to-r from-blue-100 to-blue-50 p-4 rounded-lg shadow hover:shadow-lg transition">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-bold text-blue-800">{drive.title}</h3>
                <span className={`text-sm font-medium px-2 py-1 rounded ${drive.status === 'Open' ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'}`}>
                  {drive.status}
                </span>
              </div>
              <p className="text-gray-600 text-sm">Drive Date: {drive.date}</p>
              <button className="mt-3 text-sm text-blue-600 hover:underline">View Details</button>
            </div>
          ))}
        </div>
      </div>

      {/* Past Drives */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Past Placement Drives</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {dummyDrives.filter(d => d.status === 'Closed').map((drive) => (
            <div key={drive.id} className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
              <h3 className="text-lg font-bold text-gray-700">{drive.title}</h3>
              <p className="text-sm text-gray-500">Conducted on: {drive.date}</p>
              <button className="mt-2 text-sm text-blue-600 hover:underline">Review Drive</button>
            </div>
          ))}
        </div>
      </div>

      {/* Your Created Events */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Your Upcoming Events</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {dummyEvents.map((event) => (
            <div key={event.id} className="bg-gradient-to-r from-purple-100 to-purple-50 p-4 rounded-lg shadow hover:shadow-lg transition">
              <h3 className="text-lg font-bold text-purple-800">{event.title}</h3>
              <p className="text-gray-600 text-sm">Event Date: {event.date}</p>
              <p className="text-gray-500 text-xs">Mode: {event.mode}</p>
              <button className="mt-3 text-sm text-purple-600 hover:underline">Manage Event</button>
            </div>
          ))}
        </div>
      </div>

      {/* Manage Club Section */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Manage Placement Cell</h2>
        <div className="bg-white p-6 rounded-lg shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="text-md font-medium text-gray-700">Recruitment Status</p>
            <p className="text-sm text-gray-500">Toggle open/closed status for student recruitment.</p>
          </div>
          <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-500 transition">
            <ToggleLeft size={20} /> Toggle Status
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlacementDashboardHome;
