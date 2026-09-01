import { useEffect, useState } from "react";

import {
  TrendingUp,
  ShoppingBag,
  Users,
  RotateCcw,
  Wrench,
  Package,
  Tags,
} from "lucide-react";

function StatCard({
  label,
  value,
  icon: Icon,
  color,
}) {
  return (
    <div className="relative bg-white border border-slate-200 rounded-xl h-44 p-6 hover:shadow-lg transition-all duration-300">
      <div className="absolute top-5 left-5">
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}
        >
          <Icon size={18} />
        </div>
      </div>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <h2 className="text-4xl font-bold text-slate-900">
          {value}
        </h2>

        <p className="text-sm text-slate-500 mt-2">
          {label}
        </p>
      </div>
    </div>
  );
}

export default function DashboardCards() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true);
        setErrorMessage("");

        const token =
          localStorage.getItem("admin_token");

        console.log(
          "DASHBOARD TOKEN EXISTS:",
          !!token
        );

        if (!token) {
          setErrorMessage(
            "Admin token not found. Please login again."
          );
          return;
        }

        const response = await fetch(
          "http://127.0.0.1:8003/api/admin/dashboard",
          {
            method: "GET",
            headers: {
              Accept: "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );

        console.log(
          "DASHBOARD HTTP STATUS:",
          response.status
        );

        const responseText =
          await response.text();

        console.log(
          "DASHBOARD RAW RESPONSE:",
          responseText
        );

        let data = null;

        try {
          data = JSON.parse(responseText);
        } catch (parseError) {
          console.error(
            "DASHBOARD JSON PARSE ERROR:",
            parseError
          );
        }

        console.log(
          "DASHBOARD JSON RESPONSE:",
          data
        );

        if (!response.ok) {
          setErrorMessage(
            data?.message ||
              `Dashboard API returned HTTP ${response.status}`
          );

          return;
        }

        if (!data) {
          setErrorMessage(
            "Dashboard API returned an empty response."
          );

          return;
        }

        /*
         * Accept different Laravel response structures.
         *
         * Possible:
         *
         * {
         *   success: true,
         *   dashboard: {...}
         * }
         *
         * or
         *
         * {
         *   data: {...}
         * }
         *
         * or directly:
         *
         * {
         *   today_sales: ...,
         *   total_orders: ...
         * }
         */

        const dashboardData =
          data.dashboard ||
          data.data ||
          data;

        if (
          dashboardData &&
          typeof dashboardData === "object"
        ) {
          setDashboard(dashboardData);
        } else {
          setErrorMessage(
            data.message ||
              "Invalid dashboard response."
          );
        }
      } catch (error) {
        console.error(
          "DASHBOARD FETCH ERROR:",
          error
        );

        setErrorMessage(
          error?.message ||
            "Failed to connect to dashboard API."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 7 }).map(
          (_, index) => (
            <div
              key={index}
              className="bg-white border border-slate-200 rounded-xl h-44 animate-pulse"
            />
          )
        )}
      </div>
    );
  }

  if (errorMessage) {
    return (
      <div className="bg-white border border-red-200 rounded-xl p-6">
        <p className="text-center text-red-500 font-medium">
          {errorMessage}
        </p>

        <p className="text-center text-sm text-slate-500 mt-2">
          Open browser Console to see the dashboard API response.
        </p>
      </div>
    );
  }

  if (!dashboard) {
    return (
      <div className="bg-white border border-red-200 rounded-xl p-6 text-center text-red-500">
        Dashboard data not found.
      </div>
    );
  }

  const dashboardCards = [
    {
      id: 1,
      label: "Today's Sales",
      value: `৳${Number(
        dashboard.today_sales || 0
      ).toLocaleString()}`,
      icon: TrendingUp,
      color: "bg-blue-50 text-blue-600",
    },

    {
      id: 2,
      label: "Total Orders",
      value: Number(
        dashboard.total_orders || 0
      ).toLocaleString(),
      icon: ShoppingBag,
      color: "bg-purple-50 text-purple-600",
    },

   

    {
      id: 4,
      label: "Refund Requests",
      value: Number(
        dashboard.refund_requests || 0
      ).toLocaleString(),
      icon: RotateCcw,
      color: "bg-red-50 text-red-600",
    },

    {
      id: 5,
      label: "Today's Services",
      value: Number(
        dashboard.todays_services || 0
      ).toLocaleString(),
      icon: Wrench,
      color: "bg-cyan-50 text-cyan-600",
    },

    {
      id: 6,
      label: "Total Products",
      value: Number(
        dashboard.total_products || 0
      ).toLocaleString(),
      icon: Package,
      color: "bg-emerald-50 text-emerald-600",
    },

    {
      id: 7,
      label: "Total Brands",
      value: Number(
        dashboard.total_brands || 0
      ).toLocaleString(),
      icon: Tags,
      color: "bg-indigo-50 text-indigo-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {dashboardCards.map((card) => (
        <StatCard
          key={card.id}
          label={card.label}
          value={card.value}
          icon={card.icon}
          color={card.color}
        />
      ))}
    </div>
  );
}