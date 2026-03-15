import React from 'react';
import { motion } from 'framer-motion';
import { Users, ArrowRight, Tag } from 'lucide-react';

const CLUBS = [
  {
    id: 1,
    name: "CodeCrafters",
    category: "Technical",
    description: "A community of coders, developers, and tech enthusiasts building the future.",
    image: "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: 2,
    name: "Artistic Vibes",
    category: "Cultural",
    description: "Celebrating art, music, drama, and creativity on campus.",
    image: "https://images.pexels.com/photos/2832432/pexels-photo-2832432.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: 3,
    name: "FitForce",
    category: "Sports",
    description: "Encouraging fitness, team spirit, and excellence in sports events.",
    image: "https://images.pexels.com/photos/5989172/pexels-photo-5989172.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: 4,
    name: "Literary Circle",
    category: "Literary",
    description: "For the lovers of literature, debates, poetry, and storytelling.",
    image: "https://images.pexels.com/photos/261909/pexels-photo-261909.jpeg?auto=compress&cs=tinysrgb&w=800",
  }
];

const ClubCard = ({ club, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    className="group relative rounded-xl overflow-hidden shadow-lg"
  >
    <div className="relative aspect-w-16 aspect-h-9">
      <img
        src={club.image}
        alt={club.name}
        className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
      <div className="absolute top-4 right-4">
        <span className="px-3 py-1 text-xs font-medium bg-pink-600 text-white rounded-full flex items-center">
          <Tag size={12} className="mr-1" />
          {club.category}
        </span>
      </div>
    </div>

    <div className="relative p-5">
      <div className="flex items-center text-gray-500 text-sm mb-2">
        <Users size={14} className="mr-1" />
        Active Club
      </div>

      <h3 className="text-xl font-bold text-gray-900 mb-2">{club.name}</h3>
      <p className="text-gray-600 mb-4 line-clamp-2">{club.description}</p>

      <a
        href="/register"
        className="inline-flex items-center text-pink-600 font-medium hover:text-pink-700"
      >
        Register to Join <ArrowRight size={16} className="ml-1" />
      </a>
    </div>
  </motion.div>
);

const ClubsSection = () => (
  <section id='clubs' className="py-20 bg-gray-50">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex flex-col md:flex-row md:items-end md:justify-between mb-12"
      >
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Explore Clubs</h2>
          <div className="w-20 h-1.5 bg-pink-600 rounded-full mb-4"></div>
          <p className="max-w-2xl text-lg text-gray-600">
            Connect with like-minded people and explore your interests with active student clubs.
          </p>
        </div>

        <a
          href="/register"
          className="mt-6 md:mt-0 inline-flex items-center px-5 py-2.5 bg-pink-600 text-white font-medium rounded-lg hover:bg-pink-700 transition-colors"
        >
          Join Now <ArrowRight size={16} className="ml-2" />
        </a>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {CLUBS.map((club, index) => (
          <ClubCard key={club.id} club={club} index={index} />
        ))}
      </div>
    </div>
  </section>
);

export default ClubsSection;
