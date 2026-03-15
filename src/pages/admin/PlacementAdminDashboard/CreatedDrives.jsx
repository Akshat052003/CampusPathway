// src/components/CreatedPlacementDrives.jsx
import React, { useState } from 'react';

const dummyDrives = [
  {
    id: 1,
    companyName: 'TCS',
    jobTitle: 'Software Engineer',
    type: 'On-Campus',
    status: 'Open',
    driveStartDate: '2025-07-15',
  },
  {
    id: 2,
    companyName: 'Google',
    jobTitle: 'Intern - SWE',
    type: 'Internship',
    status: 'Closed',
    driveStartDate: '2025-05-10',
  },
  {
    id: 3,
    companyName: 'Infosys',
    jobTitle: 'System Analyst',
    type: 'Off-Campus',
    status: 'Open',
    driveStartDate: '2025-06-20',
  },
];

const filterOptions = ['All', 'On-Campus', 'Off-Campus', 'Internship'];

const CreatedDrives = () => {
  const [filter, setFilter] = useState('All');

  const filteredDrives =
    filter === 'All' ? dummyDrives : dummyDrives.filter((d) => d.type === filter);

  return (
    <div className="p-4 md:p-8 w-full">
      <h1 className="text-2xl md:text-3xl font-bold text-blue-700 mb-4">Created Placement Drives</h1>

      <div className="flex gap-4 mb-6">
        {filterOptions.map((option) => (
          <button
            key={option}
            onClick={() => setFilter(option)}
            className={`px-4 py-2 rounded-full border text-sm font-medium transition-all duration-200 hover:bg-blue-100 ${
              filter === option
                ? 'bg-blue-500 text-white border-blue-500'
                : 'bg-white text-blue-700 border-blue-300'
            }`}
          >
            {option}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDrives.map((drive) => (
          <div
            key={drive.id}
            className="bg-gradient-to-br from-blue-50 to-blue-100 p-5 rounded-xl shadow hover:shadow-lg transition"
          >
            <h3 className="text-lg font-bold text-blue-800 mb-1">{drive.companyName}</h3>
            <p className="text-sm text-gray-700 font-medium mb-1">Job Title: {drive.jobTitle}</p>
            <p className="text-sm text-gray-600 mb-1">Type: {drive.type}</p>
            <p className="text-sm text-gray-600 mb-1">Drive Date: {drive.driveStartDate}</p>
            <span
              className={`inline-block text-xs font-semibold px-3 py-1 rounded-full ${
                drive.status === 'Open'
                  ? 'bg-green-200 text-green-700'
                  : 'bg-red-200 text-red-700'
              }`}
            >
              {drive.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CreatedDrives;
