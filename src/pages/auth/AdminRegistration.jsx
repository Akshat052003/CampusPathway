import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai';

const AdminRegister = () => {
  const navigate = useNavigate();

  const [showOTPFields, setShowOTPFields] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [form, setForm] = useState({
    clubName: '',
    email: '',
    otp: '',
    password: '',
    confirmPassword: '',
  });

  const [clubLogo, setClubLogo] = useState(null); // ✅ for image file

  const clubs = [
    "Coding Club",
    "Robotics Club",
    "Cultural Club",
    "Sports Club",
    "Literary Club",
    "Training and Placement Cell",
    "AWS Cloud Club",
    "Google Developer Student Club",
    "Entrepreneurship Club"
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const validatePassword = (password) => {
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?#&])[A-Za-z\d@$!%*?#&]{8,}$/;
    return regex.test(password);
  };

  const handleSendOTP = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/auth/register/admin/init", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ clubName: form.clubName, email: form.email }),
      });

      const data = await res.json();
      if (res.ok) {
        toast.success(data.message);
        setShowOTPFields(true);
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong.");
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (!validatePassword(form.password)) {
      toast.error("Password must be at least 8 characters long and include uppercase, lowercase, number, and special character.");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("email", form.email);
      formData.append("otp", form.otp);
      formData.append("password", form.password);
      formData.append("confirmPassword", form.confirmPassword);
      if (clubLogo) formData.append("clubLogo", clubLogo); // ✅ Append logo

      const res = await fetch("http://localhost:5000/api/auth/register/admin/verify", {
        method: "POST",
        body: formData, // ✅ send FormData (not JSON)
      });

      const data = await res.json();
      if (res.ok) {
        toast.success(data.message);
        setTimeout(() => navigate("/login"), 2000);
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      console.error(err);
      toast.error("Server error");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-yellow-100 via-pink-100 to-purple-200 flex items-center justify-center p-6">
      <Toaster />
      <form
        onSubmit={showOTPFields ? handleRegister : handleSendOTP}
        className="bg-white w-full max-w-xl p-10 rounded-2xl shadow-2xl space-y-6"
      >
        <h2 className="text-3xl font-bold text-center text-gray-800">
          Admin Registration
        </h2>

        <select
          name="clubName"
          value={form.clubName}
          onChange={handleChange}
          required
          className={inputStyle}
        >
          <option value="">Select Your Club</option>
          {clubs.map((club, index) => (
            <option key={index} value={club}>{club}</option>
          ))}
        </select>

        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Official Club Email"
          required
          className={inputStyle}
        />

        {!showOTPFields ? (
          <button type="submit" className={buttonStyle}>
            Verify Email
          </button>
        ) : (
          <>
            <input
              type="text"
              name="otp"
              value={form.otp}
              onChange={handleChange}
              placeholder="Enter OTP"
              required
              className={inputStyle}
            />

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Create Password"
                required
                className={inputStyle}
              />
              <span
                className="absolute right-4 top-2.5 cursor-pointer text-gray-500"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <AiOutlineEyeInvisible size={20} /> : <AiOutlineEye size={20} />}
              </span>
            </div>

            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm Password"
                required
                className={inputStyle}
              />
              <span
                className="absolute right-4 top-2.5 cursor-pointer text-gray-500"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <AiOutlineEyeInvisible size={20} /> : <AiOutlineEye size={20} />}
              </span>
            </div>

            {/* ✅ Club Logo Upload */}
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setClubLogo(e.target.files[0])}
              className={inputStyle}
              required
            />

            <button type="submit" className={buttonStyle}>
              Register Now
            </button>
          </>
        )}

        <p className="text-sm text-center text-gray-600">
          Already registered?{" "}
          <a href="/login" className="text-indigo-600 font-medium hover:underline">
            Login here
          </a>
        </p>
      </form>
    </div>
  );
};

export default AdminRegister;

const inputStyle = "w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400";
const buttonStyle = "w-full bg-indigo-600 text-white py-2 rounded-xl font-semibold hover:bg-indigo-700 transition";
