import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { CalendarDays, MapPin } from "lucide-react";
import { FiSearch } from "react-icons/fi";
import { FaArrowRight, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { toast, Toaster } from "react-hot-toast";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const EventCard = ({ event, isOpen }) => {
  const handleRegister = async () => {
    try {
      const res = await axios.post(
        `/api/events/register/${event._id}`,
        {},
        { withCredentials: true }
      );
      toast.success(res.data.message || "Successfully registered!");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to register for the event."
      );
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-gradient-to-br from-[#eef2f3] to-[#c9d6ff] text-gray-800 rounded-3xl shadow-lg hover:shadow-xl transition-transform duration-300 w-80 flex-shrink-0 border border-gray-200 group relative overflow-hidden"
    >
      <div className="relative">
        <img
          src={event.image || "/default-event.jpg"}
          alt={event.name}
          className="w-full h-48 object-cover transform transition-transform duration-500 group-hover:scale-110 rounded-t-3xl"
        />
        <span className="absolute top-2 right-2 bg-gradient-to-r from-green-400 to-blue-500 text-white text-xs px-3 py-1 rounded-full shadow-md capitalize">
          {event.category}
        </span>
      </div>
      <div className="p-5">
        <div className="flex items-center text-sm text-gray-600 mb-2">
          <CalendarDays className="w-4 h-4 mr-1" />
          <span>{new Date(event.date).toDateString()}</span>
        </div>
        <div className="flex items-center text-sm text-gray-600 mb-2">
          <MapPin className="w-4 h-4 mr-1" />
          <span>{event.location}</span>
        </div>
        <h3 className="text-xl font-semibold mb-1 font-mono tracking-wide">
          {event.name}
        </h3>
        <p className="text-sm text-gray-700 mb-4 font-light line-clamp-3">
          {event.description}
        </p>
        <div className="flex justify-between items-center">
          {event.brochure && (
            <a
              href={event.brochure}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 text-sm font-semibold hover:underline"
            >
              View Details
            </a>
          )}
          {isOpen && (
            <button
              onClick={handleRegister}
              className="bg-gradient-to-r from-green-400 to-blue-500 text-white text-sm px-3 py-1 rounded-md hover:from-green-500 hover:to-blue-600 transition"
            >
              Register Now
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const Events = () => {
  const [events, setEvents] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState("slider");
  const openRef = useRef(null);
  const upcomingRef = useRef(null);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await axios.get("/api/events/all");
        setEvents(res.data.events || []);
      } catch (err) {
        console.error("Error fetching events:", err);
        toast.error("Failed to load events.");
      }
    };
    fetchEvents();
  }, []);

  const filteredEvents = events.filter((event) =>
    event.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openEvents = filteredEvents.filter((event) => event.status === "Open");
  const upcomingEvents = filteredEvents.filter(
    (event) => event.status === "Upcoming"
  );

  const scroll = (ref, direction) => {
    if (ref.current) {
      ref.current.scrollBy({
        left: direction === "left" ? -300 : 300,
        behavior: "smooth",
      });
    }
  };

  const renderEventSection = (
    title,
    events,
    isOpen,
    colorClass,
    borderColor,
    ref
  ) => (
    <div className="mb-16">
      <div className="flex justify-between items-center mb-4">
        <h2
          className={`text-3xl font-bold ${colorClass} ${borderColor} border-b-2 inline-block`}
        >
          {title}
        </h2>
        <button
          onClick={() => setViewMode(viewMode === "grid" ? "slider" : "grid")}
          className={`text-sm ${colorClass} hover:text-gray-900 flex items-center gap-1`}
        >
          {viewMode === "grid" ? "Back to Slider" : "View All Events"}{" "}
          <FaArrowRight />
        </button>
      </div>
      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <EventCard key={event._id} event={event} isOpen={isOpen} />
          ))}
        </div>
      ) : (
        <div className="relative">
          <button
            onClick={() => scroll(ref, "left")}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-blue-300 hover:bg-blue-400 p-2 rounded-full z-10"
          >
            <FaChevronLeft className="text-white" />
          </button>
          <div
            ref={ref}
            className="flex overflow-x-auto space-x-4 scrollbar-hide px-10"
          >
            {events.map((event) => (
              <EventCard key={event._id} event={event} isOpen={isOpen} />
            ))}
          </div>
          <button
            onClick={() => scroll(ref, "right")}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-blue-300 hover:bg-blue-400 p-2 rounded-full z-10"
          >
            <FaChevronRight className="text-white" />
          </button>
        </div>
      )}
    </div>
  );

  return (
    <>
      <Navbar />
      <div className="px-6 sm:px-10 lg:px-20 py-12 bg-gradient-to-br from-[#f0f2f5] via-[#d9e4f5] to-[#f0f2f5] min-h-screen text-gray-800">
        <div className="mb-10 text-center">
          <h1 className="text-5xl font-extrabold mb-3 font-serif tracking-wide drop-shadow-md">
            Explore Campus Events
          </h1>
          <p className="text-gray-600 text-lg font-light">
            Discover, register, and participate in exciting events around the
            campus.
          </p>
          <div className="mt-6 flex justify-center">
            <div className="relative w-full max-w-lg">
              <FiSearch className="absolute left-3 top-3 text-gray-500 w-5 h-5" />
              <input
                type="text"
                placeholder="Search events..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-full bg-white text-gray-800 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
          </div>
        </div>

        {renderEventSection(
          "Open Events",
          openEvents,
          true,
          "text-blue-600",
          "border-blue-400",
          openRef
        )}

        {renderEventSection(
          "Upcoming Events",
          upcomingEvents,
          false,
          "text-green-600",
          "border-green-400",
          upcomingRef
        )}
        <Footer />
      </div>
      <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
    </>
  );
};

export default Events;
