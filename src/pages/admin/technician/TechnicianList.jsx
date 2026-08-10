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
} from "react-icons/fi";

export default function TechnicianList() {
  const [technicians, setTechnicians] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =====================================================
  // GET ALL TECHNICIANS
  // =====================================================

  useEffect(() => {
    fetch("http://localhost:8000/api/technicians", {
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
        `http://localhost:8000/api/technicians/${id}`,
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

      // Remove technician from frontend list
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
      <main className="min-h-screen bg-slate-50 p-6 md:p-8">
        <div className="flex min-h-[300px] items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-sm">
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
      <main className="min-h-screen bg-slate-50 p-6 md:p-8">

        <div className="rounded-2xl border border-rose-200 bg-white p-10 text-center shadow-sm">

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
            className="mt-5 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-600"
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
  // MAIN UI
  // =====================================================

  return (
    <main className="min-h-screen bg-slate-50 p-6 md:p-8">

      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

        <div>

          <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
            Workforce
          </p>

          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
            Technicians
          </h1>

          <p className="mt-1.5 text-sm text-slate-500">
            Manage technicians working with Molla IPS & Solar House.
          </p>

        </div>

        <NavLink
          to="/admin/technicians/create"
          className="flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-600"
        >
          <FiPlus size={17} />
          Add Technician
        </NavLink>

      </div>

      {/* =====================================================
          SUMMARY CARDS
      ====================================================== */}

      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">

        {/* TOTAL */}

        <div className="relative overflow-hidden rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm">

          <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-blue-50" />

          <div className="relative flex items-center gap-4">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
              <FiTool size={19} />
            </div>

            <div>

              <p className="text-xs font-medium text-slate-500">
                Total Technicians
              </p>

              <p className="mt-0.5 text-2xl font-bold text-slate-900">
                {technicians.length}
              </p>

            </div>

          </div>

        </div>

        {/* ACTIVE */}

        <div className="relative overflow-hidden rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm">

          <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-emerald-50" />

          <div className="relative flex items-center gap-4">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
              <FiUserCheck size={19} />
            </div>

            <div>

              <p className="text-xs font-medium text-slate-500">
                Active Technicians
              </p>

              <p className="mt-0.5 text-2xl font-bold text-emerald-600">
                {activeTechnicians}
              </p>

            </div>

          </div>

        </div>

        {/* INACTIVE */}

        <div className="relative overflow-hidden rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm">

          <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-rose-50" />

          <div className="relative flex items-center gap-4">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-600 text-white">
              <FiUserX size={19} />
            </div>

            <div>

              <p className="text-xs font-medium text-slate-500">
                Inactive Technicians
              </p>

              <p className="mt-0.5 text-2xl font-bold text-rose-500">
                {inactiveTechnicians}
              </p>

            </div>

          </div>

        </div>

      </div>

      {/* =====================================================
          TECHNICIAN TABLE
      ====================================================== */}

      <div className="overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-sm">

        <div className="overflow-x-auto">

          <table className="w-full min-w-[950px] border-collapse">

            {/* TABLE HEADER */}

            <thead className="border-b border-slate-200 bg-slate-50/80">

              <tr>

                <th className="px-5 py-4 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  ID
                </th>

                <th className="px-5 py-4 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Technician
                </th>

                <th className="px-5 py-4 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Phone
                </th>

                <th className="px-5 py-4 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Specialization
                </th>

                <th className="px-5 py-4 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Status
                </th>

                <th className="px-5 py-4 text-center text-[11px] font-semibold uppercase tracking-wider text-slate-500">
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

                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                      <FiTool size={21} />
                    </div>

                    <h3 className="mt-4 text-sm font-bold text-slate-900">
                      No Technicians Found
                    </h3>

                    <p className="mt-1 text-xs text-slate-500">
                      Add your first technician to get started.
                    </p>

                    <NavLink
                      to="/admin/technicians/create"
                      className="mt-5 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-600"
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
                    className="border-b border-slate-100 transition-colors last:border-0 hover:bg-slate-50/70"
                  >

                    {/* ID */}

                    <td className="px-5 py-4 text-sm font-semibold text-slate-500">

                      <span className="rounded-md bg-slate-100 px-2 py-1 font-mono text-xs tracking-tight text-slate-600">
                        TECH-
                        {String(technician.id).padStart(3, "0")}
                      </span>

                    </td>

                    {/* TECHNICIAN */}

                    <td className="px-5 py-4">

                      <div className="flex items-center gap-3">

                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 font-bold text-white shadow-sm">
                          {technician.name
                            ? technician.name
                                .charAt(0)
                                .toUpperCase()
                            : "T"}
                        </div>

                        <div>

                          <p className="text-sm font-semibold text-slate-900">
                            {technician.name}
                          </p>

                          <p className="mt-0.5 text-xs text-slate-500">
                            {technician.email}
                          </p>

                        </div>

                      </div>

                    </td>

                    {/* PHONE */}

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {technician.phone || "N/A"}
                    </td>

                    {/* SPECIALIZATION */}

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {technician.specialization || "N/A"}
                    </td>

                    {/* STATUS */}

                    <td className="px-5 py-4">

                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${
                          technician.status === "active"
                            ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
                            : "bg-rose-50 text-rose-700 ring-rose-200"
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

                    <td className="px-5 py-4">

                      <div className="flex items-center justify-center gap-2">

                        {/* VIEW */}

                        <NavLink
                          to={`/admin/technicians/view/${technician.id}`}
                          className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition hover:bg-blue-600 hover:text-white"
                          title="View Technician"
                        >
                          <FiEye size={16} />
                        </NavLink>

                        {/* EDIT */}

                        <NavLink
                          to={`/admin/technicians/edit/${technician.id}`}
                          className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-50 text-amber-600 transition hover:bg-amber-500 hover:text-white"
                          title="Edit Technician"
                        >
                          <FiEdit size={16} />
                        </NavLink>

                        {/* DELETE */}

                        {/* 
                          Delete button is intentionally shown
                          for BOTH active and inactive technicians.
                        */}

                        <button
                          type="button"
                          onClick={() =>
                            handleDelete(technician.id)
                          }
                          className="flex h-9 w-9 items-center justify-center rounded-lg bg-rose-50 text-rose-600 transition hover:bg-rose-600 hover:text-white"
                          title="Delete Technician"
                        >
                          <FiTrash2 size={16} />
                        </button>

                      </div>

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>

    </main>
  );
}