// src/components/PlacementCellProfile.jsx
import React from 'react';
import { Building2 } from 'lucide-react';

const PlacementCellProfile = () => {
  // Dummy data for now
  const placementCell = {
    logo: null, // Replace with a URL if available
    name: 'Placement Cell - University of Lucknow',
    email: 'placementcell@lucknowuniv.edu.in',
    description:
      'Our Placement Cell bridges the gap between students and corporate world, organizing on-campus & off-campus drives, internships, and grooming sessions to prepare students for the job market.',
  };

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto">
      <div className="bg-gradient-to-br from-blue-50 to-blue-100 shadow-md rounded-xl p-6 md:p-10">
        <div className="flex flex-col md:flex-row items-center gap-6 mb-6">
          {placementCell.logo ? (
            <img
              src={placementCell.logo}
              alt="Placement Cell Logo"
              className="w-24 h-24 rounded-full object-cover border border-blue-300"
            />
          ) : (
            <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center border border-blue-300">
              <Building2 size={36} className="text-blue-500" />
            </div>
          )}
          <div>
            <h2 className="text-2xl font-bold text-blue-800 mb-1">{placementCell.name}</h2>
            <p className="text-sm text-gray-600">{placementCell.email}</p>
          </div>
        </div>

        <div className="mt-4">
          <h3 className="text-lg font-semibold text-blue-700 mb-2">About the Placement Cell</h3>
          <p className="text-sm text-gray-700 leading-relaxed">{placementCell.description}</p>
        </div>
      </div>
    </div>
  );
};

export default PlacementCellProfile;
