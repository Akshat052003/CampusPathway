import React, { useState } from 'react';

const PlacementUpdateProfile = () => {
  const [description, setDescription] = useState('Dedicated to bridging students with top companies via campus recruitment, internships, and career workshops.');
  const [password, setPassword] = useState('');
  const [logo, setLogo] = useState(null);

  // Dummy club data
  const placementCell = {
    name: 'Placement Cell - University of Lucknow',
    email: 'placementcell@lucknowuniv.edu.in',
  };

  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setLogo(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here, connect to backend API to update description, password, and logo
    alert('Profile updated successfully!');
  };

  return (
    <div className="p-6 md:p-10 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-blue-700 mb-6">Update Placement Cell Profile</h2>

      <form
        onSubmit={handleSubmit}
        className="bg-gradient-to-br from-white to-blue-50 shadow-md rounded-xl p-6 space-y-6 animate-fade-in"
      >
        {/* Logo Upload */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Placement Cell Logo</label>
          <input type="file" accept="image/*" onChange={handleLogoChange} className="text-sm" />
          {logo && <img src={logo} alt="Logo Preview" className="w-24 h-24 rounded-full mt-3 object-cover" />}
        </div>

        {/* Club Name - Not Editable */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Placement Cell Name</label>
          <input
            type="text"
            value={placementCell.name}
            disabled
            className="w-full px-4 py-2 border border-gray-300 bg-gray-100 rounded-md text-sm cursor-not-allowed"
          />
        </div>

        {/* Email - Not Editable */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input
            type="email"
            value={placementCell.email}
            disabled
            className="w-full px-4 py-2 border border-gray-300 bg-gray-100 rounded-md text-sm cursor-not-allowed"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">About Placement Cell</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            placeholder="Enter short description..."
            className="w-full px-4 py-2 border border-gray-300 rounded-md text-sm resize-none"
          />
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Leave empty if not changing"
            className="w-full px-4 py-2 border border-gray-300 rounded-md text-sm"
          />
        </div>

        {/* Submit */}
        <div className="text-right">
          <button
            type="submit"
            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-500 transition"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
};

export default PlacementUpdateProfile;
