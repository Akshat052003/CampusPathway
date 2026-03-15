// src/components/ManagePlacementDrives.jsx
import React from 'react';
import { Pencil, Trash2, Users } from 'lucide-react';

const dummyDrives = [
  {
    id: 1,
    companyName: 'TCS',
    jobTitle: 'Software Engineer',
    driveStartDate: '2025-07-15',
    applicationDeadline: '2025-07-10',
    status: 'Open',
    type: 'On-Campus',
  },
  {
    id: 2,
    companyName: 'Infosys',
    jobTitle: 'System Analyst',
    driveStartDate: '2025-06-20',
    applicationDeadline: '2025-06-15',
    status: 'Open',
    type: 'Off-Campus',
  },
];

const ManagePlacementDrives = () => {
  return (
    <div className="p-4 md:p-8 w-full">
      <h1 className="text-2xl md:text-3xl font-bold text-blue-700 mb-6">Manage Placement Drives</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {dummyDrives.map((drive) => (
          <div
            key={drive.id}
            className="bg-gradient-to-br from-blue-50 to-blue-100 p-5 rounded-xl shadow hover:shadow-lg transition"
          >
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-lg font-bold text-blue-800">{drive.companyName}</h3>
              <span
                className={`text-xs font-semibold px-3 py-1 rounded-full ${
                  drive.status === 'Open'
                    ? 'bg-green-200 text-green-700'
                    : 'bg-red-200 text-red-700'
                }`}
              >
                {drive.status}
              </span>
            </div>
            <p className="text-sm text-gray-700 font-medium">Job Title: {drive.jobTitle}</p>
            <p className="text-sm text-gray-600">Drive Date: {drive.driveStartDate}</p>
            <p className="text-sm text-gray-600">Deadline: {drive.applicationDeadline}</p>
            <p className="text-sm text-gray-600">Type: {drive.type}</p>

            <div className="flex gap-3 mt-4">
              <button className="flex items-center gap-1 text-blue-600 hover:underline text-sm">
                <Users size={16} /> View Applicants
              </button>
              <button className="flex items-center gap-1 text-green-600 hover:underline text-sm">
                <Pencil size={16} /> Edit
              </button>
              <button className="flex items-center gap-1 text-red-600 hover:underline text-sm">
                <Trash2 size={16} /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManagePlacementDrives;
