// src/components/PlacementDriveApplicants.jsx
import React, { useState } from 'react';
import { Download, Users } from 'lucide-react';

const dummyDrives = [
  {
    id: 1,
    companyName: 'TCS',
    jobTitle: 'Software Engineer',
    type: 'On-Campus',
    applicantsCount: 25,
    driveStartDate: '2025-07-15',
  },
  {
    id: 2,
    companyName: 'Google',
    jobTitle: 'Intern - SWE',
    type: 'Internship',
    applicantsCount: 12,
    driveStartDate: '2025-05-10',
  },
  {
    id: 3,
    companyName: 'Infosys',
    jobTitle: 'System Analyst',
    type: 'Off-Campus',
    applicantsCount: 18,
    driveStartDate: '2025-06-20',
  },
];

const filterOptions = ['All', 'On-Campus', 'Off-Campus', 'Internship'];

const PlacementDriveApplicants = () => {
  const [filter, setFilter] = useState('All');

  const filteredDrives =
    filter === 'All' ? dummyDrives : dummyDrives.filter((d) => d.type === filter);

  return (
    <div className="p-4 md:p-8 w-full">
      <h1 className="text-2xl md:text-3xl font-bold text-blue-700 mb-4">Applicants by Placement Drive</h1>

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
            className="bg-gradient-to-br from-white to-blue-50 p-5 rounded-xl shadow hover:shadow-lg transition"
          >
            <h3 className="text-lg font-bold text-blue-800 mb-1">{drive.companyName}</h3>
            <p className="text-sm text-gray-700 font-medium mb-1">Job Title: {drive.jobTitle}</p>
            <p className="text-sm text-gray-600 mb-1">Type: {drive.type}</p>
            <p className="text-sm text-gray-600 mb-1">Drive Date: {drive.driveStartDate}</p>
            <p className="text-sm text-gray-800 font-semibold mb-3">Applicants: {drive.applicantsCount}</p>

            <div className="flex gap-8">
              <button className="flex items-center gap-1 text-sm text-blue-600 hover:underline">
                <Users size={16} /> View Applicants
              </button>
              <button className="flex items-center gap-1 text-sm text-green-600 hover:underline">
                <Download size={16} /> Export CSV
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PlacementDriveApplicants;
