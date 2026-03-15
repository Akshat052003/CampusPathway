import { CalendarCheck, Users, Settings, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const ClubDashboardHome = () => {
  const navigate = useNavigate();

  // Dummy event data
  const events = [
    {
      _id: '1',
      title: 'Tech Innovators Summit',
      date: 'June 15, 2025',
      time: '10:00 AM',
      status: 'Open',
    },
    {
      _id: '2',
      title: 'AI in Education Workshop',
      date: 'June 22, 2025',
      time: '2:00 PM',
      status: 'Upcoming',
    },
    {
      _id: '3',
      title: 'Design Thinking Bootcamp',
      date: 'June 28, 2025',
      time: '11:30 AM',
      status: 'Upcoming',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Upcoming Events Section */}
      <section className="bg-white rounded-2xl shadow-md p-6">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <CalendarCheck className="text-blue-600" />
            <h2 className="text-xl font-semibold text-gray-800">Your Upcoming Events</h2>
          </div>
          <Link to="/admin/clubadmindashboard/upcoming-events" className="text-blue-600 hover:underline flex items-center gap-1">
            View All <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {events.slice(0, 3).map((event, index) => (
            <motion.div
              key={event._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg shadow hover:shadow-lg transition"
            >
              <h3 className="text-md font-semibold text-gray-800">{event.title}</h3>
              <p className="text-sm text-gray-600 mt-1">{event.date} at {event.time}</p>
              <span className={`inline-block mt-2 px-2 py-1 text-xs font-semibold rounded-full 
                ${event.status === 'Open' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}
              >
                {event.status}
              </span>
              <div className="mt-4 flex gap-2">
                <button
                  onClick={() => navigate(`/admin/events/edit/${event._id}`)}
                  className="text-sm px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Manage Event
                </button>
                <button
                  onClick={() => navigate(`/admin/events/${event._id}/attendees`)}
                  className="text-sm px-3 py-1 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
                >
                  View Attendees
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Past Events Section */}
      <section className="bg-white rounded-2xl shadow-md p-6">
        <div className="flex items-center gap-2 mb-4">
          <CalendarCheck className="text-gray-600" />
          <h2 className="text-xl font-semibold text-gray-800">Past Organized Events</h2>
        </div>
        <p className="text-sm text-gray-600">You have organized 12 events so far. View detailed analytics and feedback <Link to="/admin/past-events" className="text-blue-600 underline ml-1">here</Link>.</p>
      </section>

      {/* Manage Club Section */}
      <section className="bg-white rounded-2xl shadow-md p-6">
        <div className="flex items-center gap-2 mb-4">
          <Settings className="text-red-600" />
          <h2 className="text-xl font-semibold text-gray-800">Manage Club</h2>
        </div>

        <div className="flex flex-col md:flex-row gap-4">
          <button className="px-4 py-2 bg-red-100 text-red-700 rounded hover:bg-red-200 transition">
            Toggle Recruitment Status
          </button>
          <button className="px-4 py-2 bg-gray-100 text-gray-800 rounded hover:bg-gray-200 transition">
            Update Club Info
          </button>
          <button className="px-4 py-2 bg-yellow-100 text-yellow-800 rounded hover:bg-yellow-200 transition">
            View Club Members
          </button>
        </div>
      </section>
    </div>
  );
};

export default ClubDashboardHome;
