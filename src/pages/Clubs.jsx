import React from "react";
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { FiSearch } from "react-icons/fi";
import { FaUserFriends, FaLightbulb, FaHandshake } from "react-icons/fa";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const demoClubs = [
  {
    id: 1,
    name: "Coding Club",
    description:
      "Enhance your coding skills through regular hackathons, coding sessions, and peer learning.",
    image:
      "https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg",
  },
  {
    id: 2,
    name: "Sports Club",
    description:
      "Capture the world through your lens. Participate in photo walks and exhibitions.",
    image:
      "https://images.pexels.com/photos/1466118/pexels-photo-1466118.jpeg",
  },
  {
    id: 3,
    name: "Literary Club",
    description:
      "Showcase your acting talent and be part of creative stage performances and skits.",
    image:
      "https://images.pexels.com/photos/167636/pexels-photo-167636.jpeg",
  },
  {
    id: 4,
    name: "Entrepreneurship Club",
    description:
      "Learn how to start your own venture and connect with successful entrepreneurs.",
    image:
      "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg",
  },
  {
    id: 5,
    name: "Cultural Club",
    description:
      "Celebrate diversity and organize cultural fests, music shows, and talent hunts.",
    image:
      "https://images.pexels.com/photos/3184436/pexels-photo-3184436.jpeg",
  },
];

const ClubCard = ({ club }) => (
  <motion.div
    whileHover={{ scale: 1.03 }}
    className="bg-white rounded-3xl shadow-lg overflow-hidden transition-all border border-gray-200"
  >
    <img
      src={club.image}
      alt={club.name}
      className="w-full h-48 object-cover"
    />
    <div className="p-5">
      <h3 className="text-xl font-bold mb-2 text-blue-700">{club.name}</h3>
      <p className="text-gray-700 text-sm mb-4">{club.description}</p>
      <div className="flex flex-col sm:flex-row justify-between gap-3">
        <button className="bg-blue-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-600 transition">
          View Details
        </button>
        <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-lg text-sm hover:opacity-90 transition">
          Join Now
        </button>
      </div>
    </div>
  </motion.div>
);

const WhyJoinClub = () => (
  <section className="bg-gradient-to-br from-purple-50 to-pink-50 py-16 mt-20 rounded-xl px-4 sm:px-6 lg:px-20 mb-10">
    <div className="text-center mb-10">
      <h2 className="text-3xl sm:text-4xl font-extrabold text-purple-700 mb-3">
        Why Join a Club?
      </h2>
      <p className="text-gray-600 text-base sm:text-lg">
        Enrich your college experience by becoming part of something bigger.
      </p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
      {[{
        icon: <FaUserFriends size={40} className="text-pink-500 mx-auto mb-4" />,
        title: "Networking",
        desc: "Meet like-minded students and create long-lasting friendships.",
      }, {
        icon: <FaLightbulb size={40} className="text-yellow-500 mx-auto mb-4" />,
        title: "Skill Development",
        desc: "Develop soft and technical skills through club activities and workshops.",
      }, {
        icon: <FaHandshake size={40} className="text-green-500 mx-auto mb-4" />,
        title: "Collaboration",
        desc: "Work in teams, organize events, and contribute to campus life.",
      }].map((item, idx) => (
        <div key={idx} className="text-center p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition">
          {item.icon}
          <h4 className="text-xl font-semibold text-gray-800 mb-2">{item.title}</h4>
          <p className="text-gray-600 text-sm">{item.desc}</p>
        </div>
      ))}
    </div>
  </section>
);
const pastClubEvents = [
  {
    id: 1,
    title: "HackLU 2024",
    club: "Coding Club",
    date: "March 10, 2024",
    image: "https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg",
    description: "A 24-hour hackathon that brought together 150+ student innovators.",
  },
  {
    id: 2,
    title: "FrameFest",
    club: "Photography Club",
    date: "February 25, 2024",
    image: "https://images.pexels.com/photos/1466118/pexels-photo-1466118.jpeg",
    description: "An on-campus exhibition showcasing student photography.",
  },
  {
    id: 3,
    title: "StageCraft",
    club: "Drama Club",
    date: "January 18, 2024",
    image: "https://images.pexels.com/photos/167636/pexels-photo-167636.jpeg",
    description: "A theatrical evening with powerful stage performances.",
  },
];

const HighlightsFromClubs = () => (
  <section className="py-16 px-4 sm:px-6 lg:px-20 bg-white rounded-2xl mt-20">
    <div className="text-center mb-12">
      <h2 className="text-3xl sm:text-4xl font-extrabold text-purple-700 mb-3">
        Highlights from Our Clubs
      </h2>
      <p className="text-gray-600 text-base sm:text-lg">
        A glimpse into some of the vibrant events organized by our campus clubs.
      </p>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
      {pastClubEvents.map((event) => (
        <motion.div
          key={event.id}
          whileHover={{ scale: 1.03 }}
          className="bg-gray-50 rounded-3xl shadow-lg overflow-hidden border border-gray-200 transition-all"
        >
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-48 object-cover"
          />
          <div className="p-5">
            <h3 className="text-xl font-bold mb-1 text-blue-700">{event.title}</h3>
            <p className="text-sm text-gray-500 mb-1">
              <strong>Organized by:</strong> {event.club}
            </p>
            <p className="text-sm text-gray-500 mb-2">
              <strong>Date:</strong> {event.date}
            </p>
            <p className="text-gray-700 text-sm">{event.description}</p>
          </div>
        </motion.div>
      ))}
    </div>
  </section>
);

const Clubs = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const filteredClubs = demoClubs.filter((club) =>
    club.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
    <Navbar/>
    <div className="w-full py-16 bg-gradient-to-br from-[#f0f2f5] via-[#fdfbfb] to-[#f0f2f5] min-h-screen text-gray-800">
      <div className="mb-12 text-center">
        <h1 className="text-3xl sm:text-5xl font-extrabold mb-3 font-serif tracking-wide text-blue-700 drop-shadow-md">
          Explore Campus Clubs
        </h1>
        <p className="text-gray-600 text-base sm:text-lg font-light">
          Discover your interests, build your network, and grow beyond classrooms.
        </p>
        <div className="mt-6 flex justify-center">
          <div className="relative w-full max-w-lg">
            <FiSearch className="absolute left-3 top-3 text-gray-500 w-5 h-5" />
            <input
              type="text"
              placeholder="Search clubs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 w-full bg-white text-gray-800 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {filteredClubs.map((club) => (
          <ClubCard key={club.id} club={club} />
        ))}
      </div>

      <WhyJoinClub />
      <HighlightsFromClubs />
      <Footer />
    </div>
    </>
  );
};

export default Clubs;