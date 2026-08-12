import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

import {
  FiPlus,
  FiEye,
  FiEdit,
  FiTrash2,
  FiTool,
  FiUserCheck,
  FiUserX,
  FiPhone,
  FiMail,
} from "react-icons/fi";

export default function TechnicianList() {
  const [technicians, setTechnicians] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =====================================================
  // BACKEND URL
  // =====================================================

  const API_URL = "http://localhost:8000";

  // =====================================================
  // GET ALL TECHNICIANS
  // =====================================================

  useEffect(() => {
    fetch(`${API_URL}/api/technicians`, {
      headers: {
        Accept: "application/json",
      },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch technicians.");
        }

        return response.json();
      })
      .then((result) => {
        setTechnicians(result.data || []);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Technician API Error:", error);

        setError("Unable to load technicians.");
        setLoading(false);
      });
  }, []);

  // =====================================================
  // GET PICTURE URL
  // =====================================================

  const getPictureUrl = (picture) => {
  if (!picture) {
    return null;
  }

  return `http://localhost:8000/storage/${picture}`;
};

  // =====================================================
  // DELETE TECHNICIAN
  // =====================================================

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to permanently delete this technician?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/api/technicians/${id}`,
        {
          method: "DELETE",
          headers: {
            Accept: "application/json",
          },
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Failed to delete technician."
        );
      }

      // Remove from frontend immediately
      setTechnicians((currentTechnicians) =>
        currentTechnicians.filter(
          (technician) => technician.id !== id
        )
      );
    } catch (error) {
      console.error("Delete Technician Error:", error);

      alert("Unable to delete technician.");
    }
  };

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
        <div className="flex min-h-[320px] items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="text-center">
            <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />

            <p className="text-sm font-medium text-slate-600">
              Loading technicians...
            </p>
          </div>
        </div>
      </main>
    );
  }

  // =====================================================
  // ERROR
  // =====================================================

  if (error) {
    return (
      <main className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-2xl rounded-2xl border border-rose-200 bg-white p-8 text-center shadow-sm sm:p-10">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-rose-50 text-rose-600">
            <FiUserX size={22} />
          </div>

          <h2 className="text-lg font-bold text-slate-900">
            Unable to Load Technicians
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            {error}
          </p>

          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 inline-flex items-center justify-center rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-600"
          >
            Try Again
          </button>
        </div>
      </main>
    );
  }

  // =====================================================
  // COUNTS
  // =====================================================

  const activeTechnicians = technicians.filter(
    (technician) => technician.status === "active"
  ).length;

  const inactiveTechnicians = technicians.filter(
    (technician) => technician.status === "inactive"
  ).length;

  // =====================================================
  // TECHNICIAN AVATAR
  // =====================================================

  const TechnicianAvatar = ({ technician, size = "normal" }) => {
    const pictureUrl = getPictureUrl(technician.picture);

    const sizeClass =
      size === "large"
        ? "h-16 w-16"
        : "h-11 w-11";

    if (pictureUrl) {
      return (
        <img
          src={pictureUrl}
          alt={technician.name || "Technician"}
          className={`${sizeClass} shrink-0 rounded-full object-cover shadow-sm ring-2 ring-white`}
        />
      );
    }

    return (
      <div
        className={`${sizeClass} flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 font-bold text-white shadow-sm`}
      >
        {technician.name
          ? technician.name.charAt(0).toUpperCase()
          : "T"}
      </div>
    );
  };

  // =====================================================
  // ACTION BUTTON
  // =====================================================

  const ActionButton = ({
    to,
    onClick,
    icon,
    title,
    variant,
  }) => {
    const variants = {
      view: "bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white",
      edit: "bg-amber-50 text-amber-600 hover:bg-amber-500 hover:text-white",
      delete: "bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white",
    };

    const buttonClass = `
      flex
      h-9
      w-9
      shrink-0
      items-center
      justify-center
      rounded-lg
      transition-all
      duration-200
      hover:-translate-y-0.5
      hover:shadow-sm
      ${variants[variant]}
    `;

    if (to) {
      return (
        <NavLink
          to={to}
          title={title}
          className={buttonClass}
        >
          {icon}
        </NavLink>
      );
    }

    return (
      <button
        type="button"
        onClick={onClick}
        title={title}
        className={buttonClass}
      >
        {icon}
      </button>
    );
  };

  // =====================================================
  // MAIN UI
  // =====================================================

  return (
    <main className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">

      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="mb-6 flex flex-col gap-4 sm:mb-8 lg:flex-row lg:items-end lg:justify-between">

        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-blue-600">
            Workforce
          </p>

          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Technicians
          </h1>

          <p className="mt-1.5 max-w-2xl text-sm leading-6 text-slate-500">
            Manage technicians working with Molla IPS & Solar House.
          </p>
        </div>

        <NavLink
          to="/admin/technicians/create"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-600 hover:shadow-md sm:w-auto"
        >
          <FiPlus size={17} />

          <span>Add Technician</span>
        </NavLink>

      </div>

      {/* =====================================================
          SUMMARY CARDS
      ====================================================== */}

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

        {/* TOTAL */}

        <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">

          <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-blue-50" />

          <div className="relative flex items-center gap-4">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
              <FiTool size={20} />
            </div>

            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-500">
                Total Technicians
              </p>

              <p className="mt-1 text-2xl font-bold text-slate-900">
                {technicians.length}
              </p>
            </div>

          </div>
        </div>

        {/* ACTIVE */}

        <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">

          <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-emerald-50" />

          <div className="relative flex items-center gap-4">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
              <FiUserCheck size={20} />
            </div>

            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-500">
                Active Technicians
              </p>

              <p className="mt-1 text-2xl font-bold text-emerald-600">
                {activeTechnicians}
              </p>
            </div>

          </div>
        </div>

        {/* INACTIVE */}

        <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:col-span-2 lg:col-span-1">

          <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-rose-50" />

          <div className="relative flex items-center gap-4">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-rose-600 text-white shadow-sm">
              <FiUserX size={20} />
            </div>

            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-500">
                Inactive Technicians
              </p>

              <p className="mt-1 text-2xl font-bold text-rose-500">
                {inactiveTechnicians}
              </p>
            </div>

          </div>
        </div>

      </div>

      {/* =====================================================
          DESKTOP TABLE
      ====================================================== */}

      <div className="hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:block">

        <div className="overflow-x-auto">

          <table className="w-full min-w-[900px] border-collapse">

            {/* TABLE HEADER */}

            <thead className="border-b border-slate-200 bg-slate-50">

              <tr>

                <th className="px-5 py-4 text-left text-[10px] font-bold uppercase tracking-[0.12em] text-slate-500">
                  ID
                </th>

                <th className="px-5 py-4 text-left text-[10px] font-bold uppercase tracking-[0.12em] text-slate-500">
                  Technician
                </th>

                <th className="px-5 py-4 text-left text-[10px] font-bold uppercase tracking-[0.12em] text-slate-500">
                  Phone
                </th>

                <th className="px-5 py-4 text-left text-[10px] font-bold uppercase tracking-[0.12em] text-slate-500">
                  Specialization
                </th>

                <th className="px-5 py-4 text-left text-[10px] font-bold uppercase tracking-[0.12em] text-slate-500">
                  Status
                </th>

                <th className="px-5 py-4 text-center text-[10px] font-bold uppercase tracking-[0.12em] text-slate-500">
                  Actions
                </th>

              </tr>

            </thead>

            {/* TABLE BODY */}

            <tbody>

              {technicians.length === 0 ? (

                <tr>

                  <td
                    colSpan="6"
                    className="px-5 py-16 text-center"
                  >

                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                      <FiTool size={22} />
                    </div>

                    <h3 className="mt-4 text-sm font-bold text-slate-900">
                      No Technicians Found
                    </h3>

                    <p className="mt-1 text-xs text-slate-500">
                      Add your first technician to get started.
                    </p>

                    <NavLink
                      to="/admin/technicians/create"
                      className="mt-5 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-600"
                    >
                      <FiPlus size={14} />
                      Add Technician
                    </NavLink>

                  </td>

                </tr>

              ) : (

                technicians.map((technician) => (

                  <tr
                    key={technician.id}
                    className="border-b border-slate-100 last:border-0 hover:bg-slate-50/70"
                  >

                    {/* ID */}

                    <td className="px-5 py-4 align-middle">

                      <span className="inline-flex rounded-lg bg-slate-100 px-2.5 py-1.5 font-mono text-[11px] font-semibold text-slate-600">
                        TECH-
                        {String(technician.id).padStart(3, "0")}
                      </span>

                    </td>

                    {/* TECHNICIAN */}

                    <td className="px-5 py-4 align-middle">

                      <div className="flex min-w-[220px] items-center gap-3">

                        <TechnicianAvatar technician={technician} />

                        <div className="min-w-0">

                          <p className="truncate text-sm font-bold text-slate-900">
                            {technician.name}
                          </p>

                          <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">

                            <FiMail
                              size={12}
                              className="shrink-0"
                            />

                            <span className="truncate">
                              {technician.email}
                            </span>

                          </div>

                        </div>

                      </div>

                    </td>

                    {/* PHONE */}

                    <td className="px-5 py-4 align-middle">

                      <div className="flex items-center gap-2 whitespace-nowrap text-sm text-slate-600">

                        <FiPhone
                          size={14}
                          className="text-slate-400"
                        />

                        {technician.phone || "N/A"}

                      </div>

                    </td>

                    {/* SPECIALIZATION */}

                    <td className="px-5 py-4 align-middle">

                      <span className="text-sm font-medium text-slate-600">
                        {technician.specialization || "N/A"}
                      </span>

                    </td>

                    {/* STATUS */}

                    <td className="px-5 py-4 align-middle">

                      <span
                        className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${
                          technician.status === "active"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-rose-50 text-rose-700"
                        }`}
                      >

                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            technician.status === "active"
                              ? "bg-emerald-500"
                              : "bg-rose-500"
                          }`}
                        />

                        {technician.status === "active"
                          ? "Active"
                          : "Inactive"}

                      </span>

                    </td>

                    {/* ACTIONS */}

                    <td className="px-5 py-4 align-middle">

                      <div className="flex items-center justify-center gap-2">

                        <ActionButton
                          to={`/admin/technicians/view/${technician.id}`}
                          icon={<FiEye size={15} />}
                          title="View Technician"
                          variant="view"
                        />

                        <ActionButton
                          to={`/admin/technicians/edit/${technician.id}`}
                          icon={<FiEdit size={15} />}
                          title="Edit Technician"
                          variant="edit"
                        />

                        <ActionButton
                          onClick={() =>
                            handleDelete(technician.id)
                          }
                          icon={<FiTrash2 size={15} />}
                          title="Delete Technician"
                          variant="delete"
                        />

                      </div>

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>

      {/* =====================================================
          MOBILE CARDS
      ====================================================== */}

      <div className="space-y-4 md:hidden">

        {technicians.length === 0 ? (

          <div className="rounded-2xl border border-slate-200 bg-white px-5 py-12 text-center shadow-sm">

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
              <FiTool size={22} />
            </div>

            <h3 className="mt-4 text-sm font-bold text-slate-900">
              No Technicians Found
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              Add your first technician to get started.
            </p>

          </div>

        ) : (

          technicians.map((technician) => (

            <div
              key={technician.id}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
            >

              {/* CARD TOP */}

              <div className="flex items-start justify-between gap-3">

                <div className="flex min-w-0 items-center gap-3">

                  <TechnicianAvatar
                    technician={technician}
                    size="large"
                  />

                  <div className="min-w-0">

                    <p className="truncate text-sm font-bold text-slate-900">
                      {technician.name}
                    </p>

                    <p className="mt-1 truncate text-xs text-slate-500">
                      {technician.email}
                    </p>

                    <span className="mt-2 inline-flex rounded-md bg-slate-100 px-2 py-1 font-mono text-[10px] font-semibold text-slate-600">
                      TECH-
                      {String(technician.id).padStart(3, "0")}
                    </span>

                  </div>

                </div>

                {/* STATUS */}

                <span
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[10px] font-semibold ${
                    technician.status === "active"
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-rose-50 text-rose-700"
                  }`}
                >

                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      technician.status === "active"
                        ? "bg-emerald-500"
                        : "bg-rose-500"
                    }`}
                  />

                  {technician.status === "active"
                    ? "Active"
                    : "Inactive"}

                </span>

              </div>

              {/* CARD INFO */}

              <div className="mt-5 grid grid-cols-1 gap-3 rounded-xl bg-slate-50 p-3">

                <div className="flex items-center gap-2 text-xs text-slate-600">

                  <FiPhone
                    size={14}
                    className="text-slate-400"
                  />

                  <span className="font-medium">
                    {technician.phone || "No phone number"}
                  </span>

                </div>

                <div className="flex items-center gap-2 text-xs text-slate-600">

                  <FiTool
                    size={14}
                    className="text-slate-400"
                  />

                  <span className="font-medium">
                    {technician.specialization || "No specialization"}
                  </span>

                </div>

              </div>

              {/* MOBILE ACTIONS */}

              <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-4">

                <NavLink
                  to={`/admin/technicians/view/${technician.id}`}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-50 px-3 py-2.5 text-xs font-semibold text-blue-600 transition hover:bg-blue-600 hover:text-white"
                >
                  <FiEye size={15} />
                  View
                </NavLink>

                <NavLink
                  to={`/admin/technicians/edit/${technician.id}`}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-amber-50 px-3 py-2.5 text-xs font-semibold text-amber-600 transition hover:bg-amber-500 hover:text-white"
                >
                  <FiEdit size={15} />
                  Edit
                </NavLink>

                <button
                  type="button"
                  onClick={() =>
                    handleDelete(technician.id)
                  }
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-rose-50 px-3 py-2.5 text-xs font-semibold text-rose-600 transition hover:bg-rose-600 hover:text-white"
                >
                  <FiTrash2 size={15} />
                  Delete
                </button>

              </div>

            </div>

          ))

        )}

      </div>

    </main>
  );
}