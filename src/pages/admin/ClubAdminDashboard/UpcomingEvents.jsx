// src/pages/admin/club/UpcomingEvents.jsx

import { CalendarCheck, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

const UpcomingEvents = () => {
  // Temporary dummy data
  const upcomingEvents = [
    { id: 1, title: 'Hackathon 2025', date: '10 June 2025', status: 'Upcoming' },
    { id: 2, title: 'Tech Talk AI', date: '15 June 2025', status: 'Upcoming' },
    { id: 3, title: 'Workshop: Web Dev', date: '20 June 2025', status: 'Upcoming' },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Top Heading */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <CalendarCheck className="text-blue-600" />
          <h2 className="text-2xl font-semibold text-gray-800">Your Upcoming Events</h2>
        </div>
        <Link
          to="/admin/clubadmindashboard/create-event"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition flex items-center gap-1"
        >
          <Plus size={18} /> Create Event
        </Link>
      </div>

      {/* Event Cards */}
      <div className="grid md:grid-cols-3 gap-4">
        {upcomingEvents.map((event) => (
          <div key={event.id} className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition group">
            <h3 className="text-lg font-semibold text-gray-800">{event.title}</h3>
            <p className="text-sm text-gray-600 mt-1">📅 {event.date}</p>
            <span className="inline-block bg-blue-100 text-blue-600 text-xs font-medium mt-2 px-2 py-1 rounded">
              {event.status}
            </span>
            <div className="flex gap-2 mt-4">
              <button className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition text-sm">Manage</button>
              <button className="bg-gray-200 text-gray-800 px-3 py-1 rounded hover:bg-gray-300 transition text-sm">View Attendees</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UpcomingEvents;
