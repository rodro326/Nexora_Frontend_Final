import { Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";
import ConfirmModal from "../components/common/ConfirmModal";


function DashboardLayout(){

  const navigate = useNavigate();

  const [showLogout, setShowLogout] = useState(false);


  const handleLogout = () => {
    const handleLogout = () => {
  console.log("Logout clicked");

  localStorage.removeItem("token");
  localStorage.removeItem("user");

  setShowLogout(false);

  navigate("/login");
};
  localStorage.removeItem("token");
  localStorage.removeItem("user");

  setShowLogout(false);

  navigate("/login");
};

  


  return (

    <div className="min-h-screen flex bg-gray-100">


      <aside className="w-64 bg-white border-r p-5">


        <h1 className="text-xl font-bold">
          Molla IPS Admin
        </h1>



        <nav className="mt-8 space-y-4">


          <p>
            Dashboard
          </p>


          <p>
            Categories
          </p>


          <p>
            Brands
          </p>


          <p>
            Products
          </p>



          <button
            onClick={() => setShowLogout(true)}
            className="text-red-600 mt-10 cursor-pointer"
          >
            Logout
          </button>


        </nav>


      </aside>



      <main className="flex-1 p-8">

        <Outlet />

      </main>



      <ConfirmModal

        open={showLogout}

        onClose={() => setShowLogout(false)}

        onConfirm={handleLogout}

      />


    </div>

  );

}


export default DashboardLayout;