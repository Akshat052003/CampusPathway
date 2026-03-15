import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { toast, Toaster } from "react-hot-toast";
import { motion } from "framer-motion";
import { FaUserEdit } from "react-icons/fa";

export default function UpdateStudentProfile() {
  const initialData = {
    name: "Rahul Sharma",
    enrollmentNo: "LU12345678",
    email: "rahul.sharma@example.com",
    mobileNo: "9876543210",
    year: "3",
    course: "B.Tech",
    department: "Computer Science",
    profileImage: "https://i.pravatar.cc/150?img=3",
  };

  const [profilePreview, setProfilePreview] = useState(initialData.profileImage);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: initialData.email,
      mobileNo: initialData.mobileNo,
      year: initialData.year,
    },
  });

  const onSubmit = (data) => {
    try {
      console.log("Updated data", data);
      toast.success("Profile updated successfully!");
    } catch (err) {
      toast.error("Failed to update profile.");
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setValue("profileImage", file);
      setProfilePreview(URL.createObjectURL(file));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-50 to-purple-100 flex flex-col items-center py-10 px-4">
      <Toaster position="top-right" reverseOrder={false} />
      <motion.div
        className="bg-white shadow-xl rounded-lg p-6 w-full max-w-3xl"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h2 className="text-2xl font-bold text-indigo-700 mb-6 flex items-center gap-2">
          <FaUserEdit /> Update Profile
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="flex flex-col items-center">
            <img
              src={profilePreview}
              alt="Profile"
              className="w-28 h-28 rounded-full object-cover mb-2 border-4 border-indigo-300"
            />
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="text-sm"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Read-only fields */}
            {[
              { label: "Full Name", value: initialData.name },
              { label: "Enrollment No", value: initialData.enrollmentNo },
              { label: "Course", value: initialData.course },
              { label: "Department", value: initialData.department },
            ].map((field, i) => (
              <div key={i}>
                <label className="block text-sm font-medium text-gray-600">{field.label}</label>
                <input
                  type="text"
                  value={field.value}
                  disabled
                  className="w-full mt-1 px-3 py-2 border rounded-lg bg-gray-100 cursor-not-allowed"
                />
              </div>
            ))}

            {/* Editable Fields */}
            <div>
              <label className="block text-sm font-medium text-gray-600">Email</label>
              <input
                type="email"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: "Invalid email format",
                  },
                })}
                className={`w-full mt-1 px-3 py-2 border rounded-lg ${
                  errors.email ? "border-red-500" : ""
                }`}
              />
              {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600">Mobile No</label>
              <input
                type="tel"
                {...register("mobileNo", {
                  required: "Mobile number is required",
                  pattern: {
                    value: /^[0-9]{10}$/,
                    message: "Enter 10-digit mobile number",
                  },
                })}
                className={`w-full mt-1 px-3 py-2 border rounded-lg ${
                  errors.mobileNo ? "border-red-500" : ""
                }`}
              />
              {errors.mobileNo && <p className="text-red-500 text-sm">{errors.mobileNo.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600">Year</label>
              <select
                {...register("year", { required: "Year is required" })}
                className={`w-full mt-1 px-3 py-2 border rounded-lg ${
                  errors.year ? "border-red-500" : ""
                }`}
              >
                <option value="">Select Year</option>
                <option value="1">1st Year</option>
                <option value="2">2nd Year</option>
                <option value="3">3rd Year</option>
                <option value="4">4th Year</option>
              </select>
              {errors.year && <p className="text-red-500 text-sm">{errors.year.message}</p>}
            </div>
          </div>

          <button
            type="submit"
            className="mt-6 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg font-medium shadow-md"
          >
            Save Changes
          </button>
        </form>
      </motion.div>
    </div>
  );
}
