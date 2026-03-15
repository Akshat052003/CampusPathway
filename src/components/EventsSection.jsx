import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight, Tag } from 'lucide-react';

// Mock event data
const EVENTS = [
  {
    id: 1,
    title: "Annual Tech Symposium",
    date: "June 15, 2025",
    image: "https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg?auto=compress&cs=tinysrgb&w=12260&h=750&dpr=",
    location: "Main Auditorium",
    category: "Technical",
    description: "Join us for a day of tech talks, workshops, and networking with industry professionals."
  },
  {
    id: 2,
    title: "Cultural Fest 2025",
    date: "July 10-12, 2025",
    image: "https://images.pexels.com/photos/2263436/pexels-photo-2263436.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    location: "University Grounds",
    category: "Cultural",
    description: "Three days of music, dance, art, and celebration of diverse cultures on campus."
  },
  {
    id: 3,
    title: "Career Fair",
    date: "August 5, 2025",
    image: "https://images.pexels.com/photos/1181622/pexels-photo-1181622.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    location: "Science Block",
    category: "Placement",
    description: "Meet recruiters from top companies and explore internship and job opportunities."
  },
  {
    id: 4,
    title: "Sports Tournament",
    date: "September 20, 2025",
    image: "https://images.pexels.com/photos/3621104/pexels-photo-3621104.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    location: "University Stadium",
    category: "Sports",
    description: "Compete in various sports categories and represent your department."
  }
];

const EventCard = ({ event, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative rounded-xl overflow-hidden shadow-lg"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-w-16 aspect-h-9">
        <img
          src={event.image}
          alt={event.title}
          className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>

        <div className="absolute top-4 right-4">
          <span className="px-3 py-1 text-xs font-medium bg-blue-600 text-white rounded-full flex items-center">
            <Tag size={12} className="mr-1" />
            {event.category}
          </span>
        </div>
      </div>

      <div className="relative p-5">
        <div className="flex items-center text-gray-500 text-sm mb-2">
          <Calendar size={14} className="mr-1" />
          {event.date} • {event.location}
        </div>

        <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>

        <p className="text-gray-600 mb-4 line-clamp-2">{event.description}</p>

        <motion.div
          animate={{ y: isHovered ? 0 : 10, opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <a
            href="#"
            className="inline-flex items-center text-blue-600 font-medium hover:text-blue-700"
          >
            View Details <ArrowRight size={16} className="ml-1" />
          </a>
        </motion.div>
      </div>
    </motion.div>
  );
};

const EventsSection = () => {
  return (
    <section id='events' className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-12"
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Upcoming Events</h2>
            <div className="w-20 h-1.5 bg-blue-600 rounded-full mb-4"></div>
            <p className="max-w-2xl text-lg text-gray-600">
              Discover and participate in exciting events happening around the campus.
            </p>
          </div>

          <a
            href="/events"
            className="mt-6 md:mt-0 inline-flex items-center px-5 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            View All Events <ArrowRight size={16} className="ml-2" />
          </a>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {EVENTS.map((event, index) => (
            <EventCard key={event.id} event={event} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventsSection;