import ClubAdminSidebar from "../../../components/ClubAdminSidebar"
import ClubAdminTopbar from "../../../components/ClubAdminTopbar"
import { Outlet } from "react-router-dom"

const ClubAdminDashboard = () => {
  return (
    <>
        <div className="flex min-h-screen bg-gray-100">
            <ClubAdminSidebar/>
            <div className="flex-1 flex flex-col overflow-hidden">
              <ClubAdminTopbar/>
              <main className="flex-1 overflow-y-auto p-4">
                <Outlet />
              </main> 
            </div>
            
        </div>
    </>
  )
}

export default ClubAdminDashboard