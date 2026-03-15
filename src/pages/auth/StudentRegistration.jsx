import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai';

export default function StudentRegister() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '', email: '', password: '', confirmPassword: '',
    mobileNo: '', course: '', branch: '', year: '',
    rollNo: '', admissionYear: '', passingOutYear: '',
    profilePhoto: null, otp: ''
  });

  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [passwordError, setPasswordError] = useState('');
  const [mobileError, setMobileError] = useState('');

  const courseBranches = {
    "B.Tech": ["Computer Science Engineering (CSE)", "Computer Science Engineering- Artificial Intelligence (CSE AI)", "Electronics and Communication Engineering", "Electrical Engineering (EE)", "Mechanical Engineering (ME)", "Civil Engineering (CE)"],
    "M.Tech": ["Computer Science Engineering- Artificial Intelligence (CSE AI)", "Cyber Security", "Electronics and Communication Engineering (ECE)", "Electrical Engineering (Power System)", "Mechanical Engineering (Industrial and Production Engineering)"],
    "BCA": [], "MCA": [], "BPharma": [], "DPharma": [],
  };

  const courseDurations = {
    "B.Tech": 4, "BCA": 3, "BPharma": 4,
    "M.Tech": 2, "MCA": 2, "DPharma": 2
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    const updatedData = { ...formData, [name]: value };

    if (name === 'password') {
      const isValid = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?#&])[A-Za-z\d@$!%*?#&]{8,}$/.test(value);
      setPasswordError(isValid ? "" : "Password must include A-Z, a-z, 0-9, and a special character.");
    }

    if (name === 'mobileNo') {
      setMobileError(/^\d{10}$/.test(value) ? "" : "Enter a valid 10-digit mobile number.");
    }

    if ((name === 'admissionYear' || name === 'course') && updatedData.admissionYear && updatedData.course) {
      updatedData.passingOutYear = parseInt(updatedData.admissionYear) + (courseDurations[updatedData.course] || 0);
    }

    if (name === "profilePhoto") {
      setFormData({ ...formData, profilePhoto: files[0] });
    } else {
      setFormData(updatedData);
    }
  };

  const handleSendOTP = async (e) => {
    e.preventDefault();
    if (mobileError) return toast.error("Fix mobile number error");

    try {
      const { name, email, mobileNo, course, branch, year, rollNo, admissionYear, passingOutYear } = formData;
      const res = await axios.post("http://localhost:5000/api/auth/register/student/init", {
        name, email, mobileNo, course, branch, year, rollNo, admissionYear, passingOutYear
      });

      if (res.status === 200) {
        toast.success("OTP sent to your email");
        setStep(2);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to send OTP");
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    if (passwordError) {
      toast.error("Fix password error");
      return;
    }

    try {
      const data = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (value !== null) data.append(key, value);
      });

      const res = await axios.post("http://localhost:5000/api/auth/register/student/verify", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.status === 200) {
        toast.success("Student registered successfully");
        setTimeout(() => navigate('/login'), 2000);
      } else {
        toast.error(res.data.message || "Registration failed");
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Server error");
    }
  };

  const yearOptions = formData.course ? Array.from({ length: courseDurations[formData.course] || 0 }, (_, i) => `${i + 1}`) : [];

  return (
    <div className="min-h-screen bg-gradient-to-r from-sky-100 via-indigo-100 to-purple-100 flex items-center justify-center p-6">
      <Toaster position="top-center" />
      <form onSubmit={step === 1 ? handleSendOTP : handleRegister} className="w-full max-w-4xl bg-white rounded-2xl shadow-xl p-10 grid grid-cols-2 gap-6">
        <h2 className="col-span-2 text-3xl font-bold text-center text-gray-800">Student Registration</h2>

        {step === 1 && (
          <>
            <input name="name" value={formData.name} onChange={handleChange} placeholder="Full Name" required className={inputStyle} />
            <input name="mobileNo" value={formData.mobileNo} onChange={handleChange} placeholder="Mobile Number" required className={inputStyle} />
            {mobileError && <p className="text-red-500 col-span-2">{mobileError}</p>}

            <input name="email" value={formData.email} onChange={handleChange} placeholder="Email" required className={inputStyle} />

            <select name="course" value={formData.course} onChange={handleChange} required className={inputStyle}>
              <option value="">Select Course</option>
              {Object.keys(courseDurations).map((course) => (
                <option key={course} value={course}>{course}</option>
              ))}
            </select>

            {formData.course && courseBranches[formData.course].length > 0 && (
              <select name="branch" value={formData.branch} onChange={handleChange} required className={inputStyle}>
                <option value="">Select Branch</option>
                {courseBranches[formData.course].map((b, i) => (
                  <option key={i} value={b}>{b}</option>
                ))}
              </select>
            )}

            <select name="year" value={formData.year} onChange={handleChange} required className={inputStyle}>
              <option value="">Select Year</option>
              {yearOptions.map((y, i) => <option key={i} value={y}>{y}</option>)}
            </select>

            <input name="rollNo" value={formData.rollNo} onChange={handleChange} placeholder="Roll Number" required className={inputStyle} />
            <input type="number" name="admissionYear" value={formData.admissionYear} onChange={handleChange} placeholder="Admission Year" required className={inputStyle} />
            <input type="number" name="passingOutYear" value={formData.passingOutYear} onChange={handleChange} placeholder="Passing Out Year" required className={inputStyle} />

            <div className="col-span-2">
              <label className="block text-sm mb-1 font-medium text-gray-700">Upload Profile Photo</label>
              <input type="file" name="profilePhoto" accept="image/*" onChange={handleChange} className="w-full text-sm border border-gray-300 p-2 rounded-xl" />
            </div>

            <button type="submit" className="col-span-2 bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-xl">Verify Email</button>
          </>
        )}

        {step === 2 && (
          <>
            <input name="otp" value={formData.otp} onChange={handleChange} placeholder="Enter OTP" required className={inputStyle} />

            <div className="relative">
              <input type={showPassword ? "text" : "password"} name="password" value={formData.password} onChange={handleChange} placeholder="Create Password" required className={inputStyle} />
              <span onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-2.5 text-gray-500 cursor-pointer">
                {showPassword ? <AiOutlineEyeInvisible size={22} /> : <AiOutlineEye size={22} />}
              </span>
              {passwordError && <p className="text-red-500 text-sm mt-1">{passwordError}</p>}
            </div>

            <input type={showPassword ? "text" : "password"} name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} placeholder="Confirm Password" required className={inputStyle} />

            <button type="submit" className="col-span-2 bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-xl">Verify & Register</button>
          </>
        )}

        <p className="col-span-2 text-center text-gray-600">
          Already have an account? <a href="/login" className="text-indigo-600 hover:underline">Login</a>
        </p>
      </form>
    </div>
  );
}

const inputStyle = `border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400 w-full`;
