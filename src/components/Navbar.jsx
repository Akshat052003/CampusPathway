import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [userLoggedIn, setUserLoggedIn] = useState(false);
  const [dashboardLink, setDashboardLink] = useState("/dashboard");
  const navigate = useNavigate();

  useEffect(() => {
    const studentData = localStorage.getItem("studentInfo");
    const adminData = localStorage.getItem("adminInfo");

    if (studentData || adminData) {
      setUserLoggedIn(true);
      setDashboardLink(adminData ? "/admin-dashboard" : "/student-dashboard");
    } else {
      setUserLoggedIn(false);
    }
  }, []);

  const handleLogout = async () => {
  try {
    await fetch("http://localhost:5000/api/auth/logout", {
      method: "GET",
      credentials: "include",
    });

    // Clear all localStorage items related to login
    localStorage.removeItem("studentInfo");
    localStorage.removeItem("adminInfo");
    localStorage.removeItem("adminToken"); // <-- Add this line if you store a token here
    localStorage.removeItem("studentToken"); // Optional if used

    setUserLoggedIn(false);
    navigate("/");
  } catch (error) {
    console.error("Logout error:", error);
  }
};
  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-purple-900 to-indigo-800 shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center text-white">
        <Link to="/" className="text-2xl font-bold tracking-wide">
          CampusPathway
        </Link>

        <div className="hidden md:flex gap-8 font-medium">
          <Link to="/" className="hover:text-yellow-300 transition">Home</Link>
          <Link to="/events" className="hover:text-yellow-300 transition">Events</Link>
          <Link to="/clubs" className="hover:text-yellow-300 transition">Clubs</Link>
          <Link to="/placements" className="hover:text-yellow-300 transition">Placements</Link>
          <Link to="/#about" className="hover:text-yellow-300 transition">About</Link>
          <Link to="/#features" className="hover:text-yellow-300 transition">Features</Link>
        </div>

        <div className="hidden md:flex gap-4">
          {userLoggedIn ? (
            <>
              <Link to={dashboardLink} className="px-4 py-2 text-sm border border-yellow-400 text-yellow-300 font-medium rounded hover:bg-yellow-300 hover:text-black transition">
                Dashboard
              </Link>
              <button
                onClick={handleLogout}
                className="px-4 py-2 text-sm bg-yellow-400 text-black font-semibold rounded hover:bg-yellow-300 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="px-4 py-2 text-sm bg-yellow-400 text-black font-semibold rounded hover:bg-yellow-300 transition">
                Login
              </Link>
              <Link to="/dashboard" className="px-4 py-2 text-sm border border-yellow-400 text-yellow-300 font-medium rounded hover:bg-yellow-300 hover:text-black transition">
                Dashboard
              </Link>
            </>
          )}
        </div>

        <button className="md:hidden text-white text-2xl" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <HiOutlineX /> : <HiOutlineMenu />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-indigo-900 text-white px-4 py-4 space-y-4 text-center">
          <Link to="/" onClick={() => setMenuOpen(false)} className="block hover:text-yellow-300">Home</Link>
          <Link to="/events" onClick={() => setMenuOpen(false)} className="block hover:text-yellow-300">Events</Link>
          <Link to="/clubs" onClick={() => setMenuOpen(false)} className="block hover:text-yellow-300">Clubs</Link>
          <Link to="/placements" onClick={() => setMenuOpen(false)} className="block hover:text-yellow-300">Placements</Link>
          <Link to="/about" onClick={() => setMenuOpen(false)} className="block hover:text-yellow-300">About</Link>
          <hr className="border-gray-400" />
          {userLoggedIn ? (
            <>
              <Link to={dashboardLink} onClick={() => setMenuOpen(false)} className="block text-yellow-300">Dashboard</Link>
              <button onClick={handleLogout} className="block text-yellow-400 font-semibold">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setMenuOpen(false)} className="block text-yellow-400 font-semibold">Login</Link>
              <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="block text-yellow-300">Dashboard</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
