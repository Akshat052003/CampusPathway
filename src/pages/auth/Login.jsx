import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai';

const clubList = [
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

const Login = () => {
  const navigate = useNavigate();

  const [role, setRole] = useState('student');
  const [showPassword, setShowPassword] = useState(false);
  const [showOTPFields, setShowOTPFields] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    email: '',
    password: '',
    otp: '',
    clubName: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleRoleChange = (e) => {
    setRole(e.target.value);
    setForm({
      email: '',
      password: '',
      otp: '',
      clubName: '',
    });
    setShowOTPFields(false);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (role === 'student') {
        const res = await fetch('http://localhost:5000/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: form.email,
            password: form.password,
          }),
        });

        const data = await res.json();
        if (res.ok) {
  localStorage.setItem('studentInfo', JSON.stringify(data.student));
  localStorage.setItem('studentToken', data.token); // ✅ Add this line
  toast.success(data.message);
  setTimeout(() => {
    navigate('/');
    window.location.reload(); // ✅ Will trigger HeroSection logic
  }, 2000);
} else {
          toast.error(data.message);
        }
      } else {
        const res = await fetch('http://localhost:5000/api/auth/login/admin/init', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: form.email,
            password: form.password,
            clubName: form.clubName,
          }),
        });

        const data = await res.json();
        if (res.ok) {
          toast.success(data.message);
          setShowOTPFields(true);
        } else {
          toast.error(data.message);
        }
      }
    } catch (err) {
      console.error(err);
      toast.error('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleOTPVerification = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/auth/login/admin/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: form.email,
          otp: form.otp,
        }),
      });

      const data = await res.json();
      if (res.ok) {
  console.log("Admin Data received:", data.admin); // ✅ Add this
  localStorage.setItem('adminInfo', JSON.stringify(data.admin));
  localStorage.setItem('adminToken', data.token);
  toast.success(data.message);
  setTimeout(() => {
    navigate('/');
    window.location.reload(); // Will trigger HeroSection logic
  }, 2000);
}else {
        toast.error(data.message);
      }
    } catch (err) {
      console.error(err);
      toast.error('OTP verification failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-indigo-100 via-purple-100 to-pink-200 flex items-center justify-center p-6">
      <Toaster />
      <form
        onSubmit={showOTPFields ? handleOTPVerification : handleLogin}
        className="bg-white w-full max-w-xl p-10 rounded-2xl shadow-2xl space-y-6"
      >
        <h2 className="text-3xl font-bold text-center text-gray-800">Login</h2>

        <div className="flex justify-center space-x-6 mb-6">
          <button
            type="button"
            onClick={handleRoleChange}
            value="student"
            className={`px-4 py-2 rounded-xl font-semibold ${role === 'student' ? 'bg-indigo-600 text-white' : 'bg-gray-200'}`}
          >
            Student
          </button>
          <button
            type="button"
            onClick={handleRoleChange}
            value="admin"
            className={`px-4 py-2 rounded-xl font-semibold ${role === 'admin' ? 'bg-indigo-600 text-white' : 'bg-gray-200'}`}
          >
            Admin
          </button>
        </div>

        {role === 'admin' && !showOTPFields && (
          <select
            name="clubName"
            value={form.clubName}
            onChange={handleChange}
            required
            className={inputStyle}
          >
            <option value="">Select Club</option>
            {clubList.map((club, idx) => (
              <option key={idx} value={club}>
                {club}
              </option>
            ))}
          </select>
        )}

        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email Address"
          required
          className={inputStyle}
        />

        <div className="relative">
          <input
            type={showPassword ? 'text' : 'password'}
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Password"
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

        {role === 'admin' && showOTPFields && (
          <input
            type="text"
            name="otp"
            value={form.otp}
            onChange={handleChange}
            placeholder="Enter OTP"
            required
            className={inputStyle}
          />
        )}

        <button type="submit" className={buttonStyle} disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>

        <p className="text-sm text-center text-gray-600">
          Don't have an account?{' '}
          <a
            href={role === 'student' ? '/register/student' : '/register/admin'}
            className="text-indigo-600 font-medium hover:underline"
          >
            Register here
          </a>
        </p>
      </form>
    </div>
  );
};

export default Login;

const inputStyle =
  'w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400';
const buttonStyle =
  'w-full bg-indigo-600 text-white py-2 rounded-xl font-semibold hover:bg-indigo-700 transition';
