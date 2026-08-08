import DashboardCards from "../../components/admin/DashboardCards";

function Dashboard() {
  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        gap: "24px",
      }}
    >
      <DashboardCards />

      {/* RevenueChart */}
      {/* CategoryChart */}
      {/* RecentOrders */}
    </div>
  );
}

export default Dashboard;