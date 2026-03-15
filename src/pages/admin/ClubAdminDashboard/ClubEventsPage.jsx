import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";

const ClubEventsPage = () => {
  const [clubEvents, setClubEvents] = useState([]);
  const adminData = JSON.parse(localStorage.getItem("clubAdmin"));

  useEffect(() => {
    fetchClubEvents();
  }, []);

  const fetchClubEvents = async () => {
    try {
      const response = await axios.get("/api/events/all");
      const filtered = response.data.filter(
        (event) => event.club.name === adminData?.clubName
      );
      setClubEvents(filtered);
    } catch (error) {
      toast.error("Failed to load club events");
    }
  };

  const isPastEvent = (date) => new Date(date) < new Date();

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-indigo-700 mb-6">Club Events</h2>

        {clubEvents.length === 0 ? (
          <p className="text-gray-600">No events found.</p>
        ) : (
          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6">
            {clubEvents.map((event) => (
              <motion.div
                key={event._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className={`rounded-lg shadow-lg p-5 border-2 ${isPastEvent(event.date) ? 'border-red-300' : 'border-green-300'} bg-white`}
              >
                <h3 className="text-xl font-semibold text-indigo-800 mb-1">{event.title}</h3>
                <p className="text-gray-600 text-sm mb-2">{event.description}</p>
                <p className="text-sm text-gray-700 mb-1">📍 Location: {event.location}</p>
                <p className="text-sm text-gray-700 mb-1">🕒 Time: {event.time}</p>
                <p className="text-sm text-gray-700 mb-1">📅 Date: {new Date(event.date).toLocaleDateString()}</p>
                <p className="text-sm text-gray-700 mb-1">📌 Mode: {event.mode}</p>
                <p className="text-sm text-gray-700 mb-1">⏳ Registration Deadline: {new Date(event.registrationDeadline).toLocaleDateString()}</p>
                <p className={`text-sm font-medium mt-2 ${isPastEvent(event.date) ? 'text-red-500' : 'text-green-600'}`}>
                  {isPastEvent(event.date) ? 'Past Event' : 'Upcoming Event'}
                </p>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ClubEventsPage;
