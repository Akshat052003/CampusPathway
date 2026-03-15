import PlacementAdminSidebar from "../../../components/PlacementAdminSidebar"
import { Outlet } from "react-router-dom"
import PlacementAdminTopbar from "../../../components/PlacementAdminTopbar"

const PlacementAdminDashboad = () => {
  return (
    <>
        <div className="flex min-h-screen bg-gray-100">
            <PlacementAdminSidebar/>
            <div className="flex-1 flex flex-col overflow-hidden">
                <PlacementAdminTopbar/>
                <main className="flex-1 overflow-y-auto p-4">
                <Outlet />
              </main> 
            </div>
            
        </div>
    </>
  )
}

export default PlacementAdminDashboad