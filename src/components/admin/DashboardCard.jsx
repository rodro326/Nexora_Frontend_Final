import {
  TrendingUp,
  CreditCard,
  ShoppingBag,
  Users,
  RotateCcw,
  Wrench,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

const dashboardCards = [
  {
    id: 1,
    label: "Today's Sales",
    value: "৳64,200",
    icon: TrendingUp,
    color: "bg-blue-50 text-blue-600",
    change: "+12%",
    positive: true,
  },
  {
    id: 2,
    label: "Monthly Revenue",
    value: "৳6.4L",
    icon: CreditCard,
    color: "bg-emerald-50 text-emerald-600",
    change: "+8%",
    positive: true,
  },
  {
    id: 3,
    label: "Total Orders",
    value: "96",
    icon: ShoppingBag,
    color: "bg-purple-50 text-purple-600",
    change: "+15%",
    positive: true,
  },
  {
    id: 4,
    label: "Active Customers",
    value: "1,248",
    icon: Users,
    color: "bg-amber-50 text-amber-600",
    change: "+5%",
    positive: true,
  },
  {
    id: 5,
    label: "Refund Requests",
    value: "4",
    icon: RotateCcw,
    color: "bg-red-50 text-red-600",
    change: "-2",
    positive: false,
  },
  {
    id: 6,
    label: "Today's Services",
    value: "8",
    icon: Wrench,
    color: "bg-cyan-50 text-cyan-600",
    change: "3 done",
    positive: true,
  },
];

function StatCard({ label, value, icon: Icon, color, change, positive }) {
  return (
    <div className="relative bg-white border border-slate-200 rounded-xl h-44 p-6 hover:shadow-lg transition-all duration-300">
      <div className="absolute top-5 left-5 right-5 flex justify-between items-center">
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}
        >
          <Icon size={18} />
        </div>

        <span
          className={`flex items-center gap-1 text-xs font-semibold ${
            positive ? "text-emerald-600" : "text-red-500"
          }`}
        >
          {positive ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
          {change}
        </span>
      </div>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <h2 className="text-4xl font-bold text-slate-900">{value}</h2>
        <p className="text-sm text-slate-500 mt-2">{label}</p>
      </div>
    </div>
  );
}

export default function DashboardCards() {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {dashboardCards.map((card) => (
        <StatCard
          key={card.id}
          label={card.label}
          value={card.value}
          icon={card.icon}
          color={card.color}
          change={card.change}
          positive={card.positive}
        />
      ))}
    </div>
  );
}