import React from "react";
import { Calendar, CalendarDays, Clock, MapPin } from "lucide-react";

const dummyEvents = [
  {
    id: 1,
    title: "AI & ML Bootcamp",
    organizer: "Tech Club",
    date: "2025-06-15",
    time: "10:00 AM",
    location: "Seminar Hall A",
    status: "Upcoming",
    image: "https://images.pexels.com/photos/1181396/pexels-photo-1181396.jpeg",
  },
  {
    id: 2,
    title: "Literature Workshop",
    organizer: "Literary Club",
    date: "2025-05-28",
    time: "2:00 PM",
    location: "Lab 204",
    status: "Ongoing",
    image: "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg",
  },
  {
    id: 3,
    title: "Resume Masterclass",
    organizer: "Placement Cell",
    date: "2025-04-10",
    time: "1:00 PM",
    location: "Auditorium",
    status: "Completed",
    image: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg",
  },
];

const statusColors = {
  Upcoming: "bg-blue-100 text-blue-600",
  Ongoing: "bg-yellow-100 text-yellow-700",
  Completed: "bg-green-100 text-green-600",
};

const RegisteredEvents = () => {
  return (
    <div className="p-4">
      <div className="flex items-center gap-3 mb-6">
        <CalendarDays className="text-blue-600" size={28} />
        <h2 className="text-2xl underline underline-offset-4 font-extrabold text-gray-800">Your Registered Events</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {dummyEvents.map((event) => (
          <div key={event.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <img src={event.image} alt={event.title} className="h-40 w-full object-cover" />
            <div className="p-4 space-y-2">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-800">{event.title}</h2>
                <span className={`text-sm px-3 py-1 rounded-full ${statusColors[event.status]}`}>
                  {event.status}
                </span>
              </div>
              <p className="text-gray-500">Organized by: <span className="font-medium text-gray-700">{event.organizer}</span></p>
              <div className="flex items-center text-sm text-gray-600 gap-2">
                <CalendarDays size={16} />
                {event.date}
              </div>
              <div className="flex items-center text-sm text-gray-600 gap-2">
                <Clock size={16} />
                {event.time}
              </div>
              <div className="flex items-center text-sm text-gray-600 gap-2">
                <MapPin size={16} />
                {event.location}
              </div>
              <div className="pt-3">
                <button className="w-full bg-blue-600 text-white text-sm py-2 rounded-xl hover:bg-blue-700 transition">
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RegisteredEvents;
