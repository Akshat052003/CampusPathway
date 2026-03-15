import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaEdit, FaTrash, FaUsers, FaDownload } from "react-icons/fa";

const ManageEvents = () => {
  const [events, setEvents] = useState([]);
  const navigate = useNavigate();
  const adminData = JSON.parse(localStorage.getItem("clubAdmin"));

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await axios.get("/api/events/all");
      const clubEvents = response.data.filter(
        (event) => event.club.name === adminData?.clubName
      );
      setEvents(clubEvents);
    } catch (error) {
      toast.error("Error fetching events");
    }
  };

  const handleDelete = async (eventId) => {
    if (!window.confirm("Are you sure you want to delete this event?")) return;
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`/api/events/delete/${eventId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success("Event deleted successfully");
      setEvents(events.filter((e) => e._id !== eventId));
    } catch (error) {
      toast.error("Failed to delete event");
    }
  };

  const handleExport = async (eventId) => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(`/api/events/export/${eventId}`, {
        headers: { Authorization: `Bearer ${token}` },
        responseType: "blob",
      });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `attendees_${eventId}.csv`);
      document.body.appendChild(link);
      link.click();
    } catch (error) {
      toast.error("Failed to export attendees");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold text-indigo-700 mb-6">Manage Events</h2>
        {events.length === 0 ? (
          <p className="text-gray-600">No events created yet.</p>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {events.map((event) => (
              <motion.div
                key={event._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="bg-white rounded-lg shadow-md p-6 relative"
              >
                <h3 className="text-lg font-semibold text-indigo-800">{event.title}</h3>
                <p className="text-gray-600 mt-1">{event.description}</p>
                <p className="mt-2 text-sm text-gray-500">
                  Date: {new Date(event.date).toLocaleDateString()} | Time: {event.time}
                </p>
                <p className="text-sm text-gray-500">Venue: {event.location}</p>
                <p className="text-sm text-gray-500">Mode: {event.mode}</p>

                <div className="flex items-center gap-4 mt-4">
                  <button
                    onClick={() => navigate(`/admin/edit-event/${event._id}`)}
                    className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded flex items-center gap-2"
                  >
                    <FaEdit /> Edit
                  </button>

                  <button
                    onClick={() => handleDelete(event._id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded flex items-center gap-2"
                  >
                    <FaTrash /> Delete
                  </button>

                  <button
                    onClick={() => navigate(`/admin/event/${event._id}/attendees`)}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded flex items-center gap-2"
                  >
                    <FaUsers /> Attendees
                  </button>

                  <button
                    onClick={() => handleExport(event._id)}
                    className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded flex items-center gap-2"
                  >
                    <FaDownload /> Export
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageEvents;
