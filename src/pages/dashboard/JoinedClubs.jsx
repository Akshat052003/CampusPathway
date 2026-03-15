import React from 'react';
import { Users } from 'lucide-react';

const JoinedClubs = () => {
  const joinedClubs = [
    {
      id: 1,
      name: 'Coding Club',
      description: 'A community for tech enthusiasts to collaborate on innovative projects.',
      logo: 'https://via.placeholder.com/80',
      joinedDate: 'March 2025',
    },
    {
      id: 2,
      name: 'Literary Society',
      description: 'Celebrating the art of writing, literature, and spoken word.',
      logo: 'https://via.placeholder.com/80',
      joinedDate: 'February 2025',
    },
    {
      id: 3,
      name: 'Robotics Club',
      description: 'Environmental awareness, clean-ups, and sustainability initiatives.',
      logo: 'https://via.placeholder.com/80',
      joinedDate: 'January 2025',
    },
  ];

  return (
    <div className="p-4">
      <div className="flex items-center gap-3 mb-6">
        <Users className="text-blue-600" size={28} />
        <h2 className="text-2xl font-bold underline underline-offset-4 text-gray-800">Your Joined Clubs</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {joinedClubs.map((club) => (
          <div key={club.id} className="bg-white shadow-md rounded-2xl p-4 hover:shadow-lg transition-all border border-gray-200">
            <div className="flex items-center gap-4 mb-4">
              <img
                src={club.logo}
                alt={club.name}
                className="w-16 h-16 rounded-full object-cover border-2 border-blue-500"
              />
              <div>
                <h3 className="text-xl font-semibold text-gray-800">{club.name}</h3>
                <p className="text-sm text-gray-500">Joined: {club.joinedDate}</p>
              </div>
            </div>
            <p className="text-gray-600 mb-4 text-sm">{club.description}</p>
            <button
              className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-500 transition"
              disabled
            >
              View Club
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default JoinedClubs;
