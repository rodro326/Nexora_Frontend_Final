import { Outlet } from "react-router-dom";
import Navbar from "../components/navbar/Navbar";
import FooterSection from "../components/home/FooterSection";

function MainLayout() {
  return (
    <>
      <Navbar />

      <main>
        <Outlet />
      </main>

      <FooterSection />
    </>
  );
}

export default MainLayout;