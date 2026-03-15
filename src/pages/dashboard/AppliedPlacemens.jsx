import React from "react";
import { Briefcase, Building2, Laptop2 } from "lucide-react";

const appliedPlacements = [
  {
    id: 1,
    title: "Google Software Engineer",
    company: "Google",
    type: "on-campus",
    location: "Bangalore, India",
    deadline: "2025-06-15",
  },
  {
    id: 2,
    title: "Data Analyst Intern",
    company: "Stripe",
    type: "internship",
    location: "Remote",
    deadline: "2025-06-30",
  },
  {
    id: 3,
    title: "Business Analyst",
    company: "Deloitte",
    type: "off-campus",
    location: "Gurgaon, India",
    deadline: "2025-06-22",
  },
];

const PlacementCard = ({ placement }) => (
  <div className="bg-white rounded-2xl shadow hover:shadow-lg transition p-5">
    <div className="flex items-center justify-between mb-2">
      <h3 className="text-lg font-semibold">{placement.title}</h3>
      <span className="text-sm text-gray-500">{placement.company}</span>
    </div>
    <p className="text-sm text-gray-600 mb-1">📍 {placement.location}</p>
    <p className="text-sm text-gray-600 mb-3">🗓️ Deadline: {placement.deadline}</p>
    <button className="px-4 py-1 text-sm rounded-xl bg-blue-100 text-blue-700 hover:bg-blue-200">
      View Details
    </button>
  </div>
);

const AppliedPlacements = () => {
  const onCampus = appliedPlacements.filter((p) => p.type === "on-campus");
  const offCampus = appliedPlacements.filter((p) => p.type === "off-campus");
  const internships = appliedPlacements.filter((p) => p.type === "internship");

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-6">🎯 Your Applied Placements</h2>

      {/* On-Campus */}
      {onCampus.length > 0 && (
        <section className="mb-10">
          <h3 className="text-xl font-semibold text-blue-700 mb-3 flex items-center gap-2">
            <Building2 size={20} /> On-Campus Drives
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {onCampus.map((placement) => (
              <PlacementCard key={placement.id} placement={placement} />
            ))}
          </div>
        </section>
      )}

      {/* Off-Campus */}
      {offCampus.length > 0 && (
        <section className="mb-10">
          <h3 className="text-xl font-semibold text-green-700 mb-3 flex items-center gap-2">
            <Briefcase size={20} /> Off-Campus Drives
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {offCampus.map((placement) => (
              <PlacementCard key={placement.id} placement={placement} />
            ))}
          </div>
        </section>
      )}

      {/* Internships */}
      {internships.length > 0 && (
        <section className="mb-10">
          <h3 className="text-xl font-semibold text-purple-700 mb-3 flex items-center gap-2">
            <Laptop2 size={20} /> Internships
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {internships.map((placement) => (
              <PlacementCard key={placement.id} placement={placement} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default AppliedPlacements;
