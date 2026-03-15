import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom'
import GlobalLoader from './components/GlobalLoader'
import ScrollToHashElement from './components/ScrollToHashElement'
import StudentRegistration from './pages/auth/StudentRegistration'
import AdminRegistration from './pages/auth/AdminRegistration'
import Login from './pages/auth/Login'
import Home from './pages/Home'
import Events from './pages/Events'
import Clubs from './pages/Clubs'
import Placements from './pages/Placements'
import StudentDashboard from './pages/dashboard/StudentDashboard'
import StudentDashboardHome from './pages/dashboard/StudentDashboardHome';
import Profile from './pages/dashboard/Profile'
import JoinedClubs from './pages/dashboard/JoinedClubs'
import RegisteredEvents from './pages/dashboard/RegisteredEvents'
import AppliedPlacemens from './pages/dashboard/AppliedPlacemens'
import Updateprofile from './pages/dashboard/Updateprofile'
import PageWrapper from './components/PageWrapper'
import ClubAdminDashboard from './pages/admin/ClubAdminDashboard/ClubAdminDashboard'
import ClubDashboardHome from './pages/admin/ClubAdminDashboard/ClubDashboardHome'
import UpcomingEvents from './pages/admin/ClubAdminDashboard/UpcomingEvents'
import CreateEventForm from './pages/admin/ClubAdminDashboard/CreateEventForm'
import ManageEvents from './pages/admin/ClubAdminDashboard/ManageEvents'
import ClubEventsPage from './pages/admin/ClubAdminDashboard/ClubEventsPage'
import ClubProfile from './pages/admin/ClubAdminDashboard/ClubProfile'
import ClubMembers from './pages/admin/ClubAdminDashboard/ClubMembers'
import UpdateProfile from './pages/admin/ClubAdminDashboard/UpdateProfile'
import PlacementAdminDashboad from './pages/admin/PlacementAdminDashboard/PlacementAdminDashboard'
import PlacementDashboardHome from './pages/admin/PlacementAdminDashboard/PlacementDashboardHome'
import CreatePlacementDrive from './pages/admin/PlacementAdminDashboard/CreatePlacementDrive'
import ManagePlacementDrives from './pages/admin/PlacementAdminDashboard/ManagePlacementDrives'
import CreatedDrives from './pages/admin/PlacementAdminDashboard/CreatedDrives'
import PlacementDriveApplicants from './pages/admin/PlacementAdminDashboard/PlacementDriveApplicants'
import CreateEvent from './pages/admin/PlacementAdminDashboard/CreateEvent'
import CellMembers from './pages/admin/PlacementAdminDashboard/CellMembers'
import PlacementCellProfile from './pages/admin/PlacementAdminDashboard/PlacementCellProfile'
import PlacementUpdateProfile from './pages/admin/PlacementAdminDashboard/PlacementUpdateProfile'


const App = () => {
  return (
    <Router>
      <AppWithRouter />
    </Router>
  )
}

const AppWithRouter = () => {
  const location = useLocation();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Show loader on route change
    setLoading(true);
    const timeout = setTimeout(() => setLoading(false), 500); // simulate load
    return () => clearTimeout(timeout);
  }, [location]);

  return (
    <>
      {loading && <GlobalLoader />}
      <ScrollToHashElement />
      <Routes>
        <Route path='/register/student' element={<StudentRegistration />} />
        <Route path='/register/admin' element={<AdminRegistration />} />
        <Route path='/login' element={<Login />} />
        <Route path='/' element={<Home />} />
        <Route path="/events" element={<PageWrapper><Events /></PageWrapper>} />
        <Route path="/clubs" element={<PageWrapper><Clubs /></PageWrapper>} />
        <Route path="/placements" element={<PageWrapper><Placements /></PageWrapper>} />

         <Route path="/dashboard" element={<StudentDashboard/>}>
            <Route index element={<StudentDashboardHome />} /> 
            <Route path="profile" element={<Profile/>} />
            <Route path="registered-events" element={<RegisteredEvents />} />
            <Route path="joined-clubs" element={<JoinedClubs/>} />
            <Route path="applied-placements" element={<AppliedPlacemens/>} />
            <Route path="update-profile" element={<Updateprofile/>} />
         </Route>
         
         <Route path='/admin/clubadmindashboard' element={<ClubAdminDashboard/>}>
            <Route index element={<ClubDashboardHome/>} />
            <Route path = "upcoming-events" element={<UpcomingEvents/>} />
            <Route path = "create-event" element={<CreateEventForm/>} />
            <Route path = "manage-events" element={<ManageEvents/>} />
            <Route path = "club-events" element={<ClubEventsPage/>} />
            <Route path = 'club-profile' element={<ClubProfile/>} />
            <Route path = 'club-members' element={<ClubMembers/>} />
            <Route path='update-profile' element={<UpdateProfile/>} />

         </Route>
         <Route path='/admin/placementadmindashboard' element={<PlacementAdminDashboad/>}>
          <Route index element={<PlacementDashboardHome/>} />
          <Route path='create-drive' element={<CreatePlacementDrive/>} />
          <Route path='manage-drives' element={<ManagePlacementDrives/>} />
          <Route path='created-drives' element={<CreatedDrives/>} /> 
          <Route path = 'applicants' element={<PlacementDriveApplicants/>} />
          <Route path='create-event' element={<CreateEvent/>} />
          <Route path = 'manage-events' element={<ManageEvents/>} />
          <Route path='cell-members' element={<CellMembers/>} />
          <Route path='profile' element={<PlacementCellProfile/>} />
          <Route path='update-profile' element={<PlacementUpdateProfile/>} />
         </Route>
      </Routes>
    </>
  )
}

export default App;
