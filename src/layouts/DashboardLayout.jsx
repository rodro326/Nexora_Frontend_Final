import { Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";
import ConfirmModal from "../components/common/ConfirmModal";
import Sidebar from "../components/admin/Sidebar";
import Topbar from "../components/admin/Topbar";


function DashboardLayout(){

  const navigate = useNavigate();

  const [showLogout, setShowLogout] = useState(false);


  const handleLogout = () => {
  console.log("Logout clicked");

  localStorage.removeItem("token");
  localStorage.removeItem("user");

  setShowLogout(false);

  navigate("/login");
};

  


  return (

    <div className="min-h-screen flex bg-gray-100">

  <Sidebar onLogout={() => setShowLogout(true)} />

  <div className="flex-1 flex flex-col">

    <Topbar />

    <main className="flex-1 p-8">
      <Outlet />
    </main>

  </div>

</div>

  );

}


export default DashboardLayout;