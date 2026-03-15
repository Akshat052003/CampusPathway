import { CalendarCheck, Briefcase, Users, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const StudentDashboardHome = () => {
  return (
    <div className="space-y-8">
      {/* Events Section */}
      <section className="bg-white rounded-2xl shadow-md p-6">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <CalendarCheck className="text-blue-600" />
            <h2 className="text-xl font-semibold text-gray-800">Registered Events</h2>
          </div>
          <Link to="/dashboard/registered-events" className="text-blue-600 hover:underline flex items-center gap-1">
            View All <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {[
            { id: 1, title: 'Tech Talk 2025', description: 'Insights into AI and ML by industry leaders.', date: '24 May 2025' },
            { id: 2, title: 'Hackathon Sprint', description: '48-hour coding challenge with prizes.', date: '18 June 2025' },
            { id: 3, title: 'Startup Expo', description: 'Explore student-led startups and innovation.', date: '5 July 2025' },
          ].map((event) => (
            <div key={event.id} className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg shadow hover:shadow-lg transition">
              <h3 className="text-md font-semibold text-gray-800">{event.title}</h3>
              <p className="text-sm text-gray-600 mt-1">{event.description}</p>
              <p className="text-sm text-blue-700 mt-2">📅 {event.date}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Placements Section */}
      <section className="bg-white rounded-2xl shadow-md p-6">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <Briefcase className="text-green-600" />
            <h2 className="text-xl font-semibold text-gray-800">Applied Placements</h2>
          </div>
          <Link to="/dashboard/applied-placements" className="text-green-600 hover:underline flex items-center gap-1">
            View All <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {[
            { id: 1, company: 'Accenture', role: 'Software Engineer Intern', deadline: '28 May 2025' },
            { id: 2, company: 'Infosys', role: 'System Engineer', deadline: '10 June 2025' },
            { id: 3, company: 'TCS', role: 'Backend Developer', deadline: '15 June 2025' },
          ].map((placement) => (
            <div key={placement.id} className="bg-gradient-to-r from-green-50 to-green-100 p-4 rounded-lg shadow hover:shadow-lg transition">
              <h3 className="text-md font-semibold text-gray-800">{placement.company}</h3>
              <p className="text-sm text-gray-600 mt-1">Role: {placement.role}</p>
              <p className="text-sm text-green-700 mt-2">🗓️ Deadline: {placement.deadline}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Clubs Section */}
      <section className="bg-white rounded-2xl shadow-md p-6">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <Users className="text-purple-600" />
            <h2 className="text-xl font-semibold text-gray-800">Joined Clubs</h2>
          </div>
          <Link to="/dashboard/joined-clubs" className="text-purple-600 hover:underline flex items-center gap-1">
            View All <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {[
            { id: 1, name: 'Coding Club', description: 'A tech club for coding enthusiasts', status: '✨ Active Member' },
            { id: 2, name: 'Literary Society', description: 'Fostering a love for literature and debates', status: '📖 Contributor' },
            { id: 3, name: 'Robotics Club', description: 'Design, build and compete with robots', status: '🤖 Robotics Lead' },
          ].map((club) => (
            <div key={club.id} className="bg-gradient-to-r from-purple-50 to-purple-100 p-4 rounded-lg shadow hover:shadow-lg transition">
              <h3 className="text-md font-semibold text-gray-800">{club.name}</h3>
              <p className="text-sm text-gray-600 mt-1">{club.description}</p>
              <p className="text-sm text-purple-700 mt-2">{club.status}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default StudentDashboardHome;
