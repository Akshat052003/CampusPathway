import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiSearch } from "react-icons/fi";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import PageWrapper from "../components/PageWrapper";

// Demo Data for Placement Drives
const demoPlacements = [
  {
    id: 1,
    companyLogo: "https://media.istockphoto.com/id/1267582949/photo/tata-consultancy-services-ltd-offices.jpg?s=612x612&w=0&k=20&c=0s7mnnlbvNOWRPxsWMbEPEpPZErOf6eXscfMLOD5a5Y=",
    jobTitle: "Software Developer",
    companyName: "Tata Consultancy Services",
    location: "Mumbai, India",
    courseEligibility: "B.Tech, MCA",
    eligibility: "Passing out year: 2024 | Branch: Computer Science",
    deadline: "May 30, 2024",
  },
  {
    id: 2,
    companyLogo: "https://images.unsplash.com/photo-1662947036644-ecfde1221ac7?q=80&w=2128&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    jobTitle: "Business Analyst",
    companyName: "Microsoft",
    location: "Bangalore, India",
    courseEligibility: "B.Tech, BCA",
    eligibility: "Passing out year: 2024 | Branch: All Branches",
    deadline: "June 15, 2024",
  },
  {
    id: 3,
    companyLogo: "https://media.istockphoto.com/id/1301831812/photo/exterior-view-of-the-headquarters-building-of-capgemini-in-issy-les-moulineaux-france.jpg?s=612x612&w=0&k=20&c=W-SyCXpWVJ3H95nnR7c97ygS2sbXw9MniPAmwI72NTg=",
    jobTitle: "Data Analyst",
    companyName: "Capgemini",
    location: "Hyderabad, India",
    courseEligibility: "B.Tech, M.Tech",
    eligibility: "Passing out year: 2024 | Branch: IT, CSE",
    deadline: "July 10, 2024",
  },
  {
    id: 4,
    companyLogo: "https://images.unsplash.com/photo-1562705121-e624542c7b9b?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    jobTitle: "Cloud Engineer Intern",
    companyName: "IBM",
    location: "Remote",
    courseEligibility: "B.Tech, MCA",
    eligibility: "Passing out year: 2025 | Branch: IT, ECE",
    deadline: "June 30, 2024",
  },
  {
    id: 2,
    companyLogo: "https://images.unsplash.com/photo-1662947036644-ecfde1221ac7?q=80&w=2128&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    jobTitle: "Technical Support Intern",
    companyName: "Microsoft",
    location: "Bangalore, India",
    courseEligibility: "B.Tech, BCA",
    eligibility: "Passing out year: 2024 | Branch: All Branches",
    deadline: "June 15, 2024",
  },
  
];

// Placement Card Component
const PlacementCard = ({ placement }) => (
  <motion.div
    whileHover={{ scale: 1.03 }}
    className="bg-white rounded-3xl shadow-lg overflow-hidden border border-gray-200 transition-all"
  >
    <img
      src={placement.companyLogo}
      alt={placement.companyName}
      className="w-full object-cover h-50 "
    />
    <div className="p-5">
      <h3 className="text-xl font-bold mb-2 text-blue-700">{placement.jobTitle}</h3>
      <p className="text-gray-700 text-lg font-bold mb-1"><strong>{placement.companyName}</strong></p>
      <p className="text-zinc-800 text-sm mb-2">{placement.location}</p>
      <p className="text-zinc-800 text-sm mb-2">{placement.courseEligibility}</p>
      <p className="text-zinc-800 text-sm mb-2">{placement.eligibility}</p>
      <p className="text-zinc-800 text-sm mb-4"><strong>Deadline:</strong> {placement.deadline}</p>
      <div className="flex gap-3">
        <button className="bg-blue-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-600 transition">
          View Details
        </button>
        <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-lg text-sm hover:opacity-90 transition">
          Apply Now
        </button>
      </div>
    </div>
  </motion.div>
);

// Placement Page Header
const PlacementPageHeader = () => (
  <div className="mb-12 text-center">
    <h1 className="text-3xl sm:text-5xl font-extrabold mb-3 font-serif tracking-wide text-blue-700 drop-shadow-md">
      Explore Placement Opportunities
    </h1>
    <p className="text-gray-600 text-base sm:text-lg font-light">
      Apply for jobs, internships, and career-enhancing opportunities.
    </p>
  </div>
);

// Placement Filters and Search Bar
const PlacementFilters = ({ setSearchTerm }) => (
  <div className="mt-6 flex justify-center">
    <div className="relative w-full max-w-lg">
      <FiSearch className="absolute left-3 top-3 text-gray-500 w-5 h-5" />
      <input
        type="text"
        placeholder="Search placements by company or job title..."
        onChange={(e) => setSearchTerm(e.target.value)}
        className="pl-10 pr-4 py-2 w-full bg-white text-gray-800 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
    </div>
  </div>
);

// Placement Page Component
const Placements = () => {
  const [searchTerm, setSearchTerm] = useState("");

  // Filter placements based on search term (company name or job title)
  const filteredPlacements = demoPlacements.filter((placement) =>
    placement.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    placement.jobTitle.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <Navbar />
      <div className="w-full py-16 bg-gradient-to-br from-[#f0f2f5] via-[#fdfbfb] to-[#f0f2f5] min-h-screen text-gray-800">
        <PlacementPageHeader />
        <PlacementFilters setSearchTerm={setSearchTerm} />

        {/* Open Placement Drives Section */}
        <section className="mt-16">
          <h2 className="text-3xl text-center font-extrabold underline underline-offset-4 text-blue-700 mb-7">Open On-campus Placement Drives</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {filteredPlacements.map((placement) => (
              <PlacementCard key={placement.id} placement={placement} />
            ))}
          </div>
        </section>

        {/* Upcoming Placements Section */}
        <section className="mt-16 bg-sky-50">
          <h2 className="text-3xl py-4 font-extrabold underline underline-offset-4 text-blue-700 text-center mb-6">Upcoming On-campus Placement Drives</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {filteredPlacements.map((placement) => (
              <PlacementCard key={placement.id} placement={placement} />
            ))}
          </div>
        </section>

        {/* Off-campus Placement Opportunities Section */}
        <section className="mt-20 py-4 bg-white">
          <h2 className="text-3xl text-center underline underline-offset-4 font-extrabold text-blue-700 mb-6">Off-campus Placement Opportunities</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {filteredPlacements.map((placement) => (
              <PlacementCard key={placement.id} placement={placement} />
            ))}
          </div>
        </section>

        {/* Internships Available Section */}
        <section className="mt-16 mb-12">
          <h2 className="text-3xl font-extrabold underline underline-offset-4 text-center text-blue-700 mb-8">Internships Available</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {filteredPlacements.map((placement) => (
              <PlacementCard key={placement.id} placement={placement} />
            ))}
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default Placements;
