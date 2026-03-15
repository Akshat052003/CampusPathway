import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaCamera, FaLock } from "react-icons/fa";
import { toast } from "react-hot-toast";

const UpdateProfile = () => {
  const [description, setDescription] = useState("This is a short description about the club. You can update it here.");
  const [logo, setLogo] = useState(null);
  const [passwordSection, setPasswordSection] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setLogo(URL.createObjectURL(file));
      toast.info("Logo selected successfully");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (passwordSection && password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    toast.success("Profile updated successfully (dummy)");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-indigo-200 py-10 px-4 flex justify-center items-center">
      <motion.div
        className="bg-white rounded-xl shadow-xl p-6 w-full max-w-3xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-2xl font-bold text-indigo-700 text-center mb-4">Update Club Profile</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex flex-col items-center">
            <div className="relative">
              <img
                src={logo || "https://via.placeholder.com/100"}
                alt="Club Logo"
                className="w-24 h-24 rounded-full object-cover border-4 border-indigo-500"
              />
              <label className="absolute bottom-0 right-0 bg-indigo-600 p-1 rounded-full cursor-pointer">
                <FaCamera className="text-white" />
                <input type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} />
              </label>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-600">Club Name</label>
              <input
                type="text"
                value="Technical Club"
                disabled
                className="w-full mt-1 p-2 border border-gray-300 rounded-md bg-gray-100 text-gray-700"
              />
            </div>
            <div>
              <label className="text-sm text-gray-600">Email</label>
              <input
                type="email"
                value="technical@univ.edu"
                disabled
                className="w-full mt-1 p-2 border border-gray-300 rounded-md bg-gray-100 text-gray-700"
              />
            </div>
          </div>

          <div>
            <label className="text-sm text-gray-600">Short Description</label>
            <textarea
              rows="3"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-300"
              placeholder="Write a short description about your club..."
            ></textarea>
          </div>

          <div>
            <button
              type="button"
              className="flex items-center text-indigo-600 hover:text-indigo-800"
              onClick={() => setPasswordSection(!passwordSection)}
            >
              <FaLock className="mr-2" /> {passwordSection ? "Cancel Password Change" : "Change Password"}
            </button>
          </div>

          {passwordSection && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-gray-600">New Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full mt-1 p-2 border border-gray-300 rounded-md"
                  placeholder="New Password"
                />
              </div>
              <div>
                <label className="text-sm text-gray-600">Confirm Password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full mt-1 p-2 border border-gray-300 rounded-md"
                  placeholder="Confirm Password"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded-md font-semibold shadow-md transition-transform transform hover:scale-105"
          >
            Update Profile
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default UpdateProfile;
