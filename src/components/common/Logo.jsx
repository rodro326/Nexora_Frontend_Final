import { FaBolt } from "react-icons/fa6";

function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white">
        <FaBolt size={20} />
      </div>

      <div>
        <h2 className="text-lg font-bold text-slate-900">
          Molla IPS
        </h2>

        <p className="text-xs text-slate-500">
          & Solar House
        </p>
      </div>
    </div>
  );
}

export default Logo;