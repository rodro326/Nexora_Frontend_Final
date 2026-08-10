import { useEffect, useState } from "react";
import { NavLink, useParams } from "react-router-dom";
import {
  FiArrowLeft,
  FiEdit,
  FiUser,
  FiMail,
  FiPhone,
  FiTool,
  FiMapPin,
  FiCalendar,
  FiCheckCircle,
  FiXCircle,
} from "react-icons/fi";

export default function ViewTechnician() {
  const { id } = useParams();

  const [technician, setTechnician] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =====================================================
  // GET SINGLE TECHNICIAN
  // =====================================================

  useEffect(() => {
    fetch(`http://localhost:8000/api/technicians/${id}`, {
      headers: {
        Accept: "application/json",
      },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Technician not found.");
        }

        return response.json();
      })
      .then((result) => {
        setTechnician(result.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("View Technician Error:", error);

        setError("Unable to load technician information.");
        setLoading(false);
      });
  }, [id]);

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 p-6 md:p-8">

        <div className="mb-8">
          <NavLink
            to="/admin/technicians"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600"
          >
            <FiArrowLeft size={16} />
            Back to Technicians
          </NavLink>
        </div>

        <div className="flex min-h-[300px] items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-sm">

          <div className="text-center">

            <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />

            <p className="text-sm font-medium text-slate-600">
              Loading technician...
            </p>

          </div>

        </div>

      </div>
    );
  }

  // =====================================================
  // ERROR
  // =====================================================

  if (error || !technician) {
    return (
      <div className="min-h-screen bg-slate-50 p-6 md:p-8">

        <NavLink
          to="/admin/technicians"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600"
        >
          <FiArrowLeft size={16} />
          Back to Technicians
        </NavLink>

        <div className="mt-6 rounded-2xl border border-rose-200 bg-white p-10 text-center shadow-sm">

          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-rose-50 text-rose-600">
            <FiXCircle size={22} />
          </div>

          <h2 className="text-lg font-bold text-slate-900">
            Technician Not Found
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            {error || "The requested technician could not be found."}
          </p>

        </div>

      </div>
    );
  }

  // =====================================================
  // MAIN UI
  // =====================================================

  const isActive = technician.status === "active";

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-8">

      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

        <div>

          <NavLink
            to="/admin/technicians"
            className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600"
          >
            <FiArrowLeft size={16} />
            Back to Technicians
          </NavLink>

          <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
            Workforce
          </p>

          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
            Technician Details
          </h1>

          <p className="mt-1.5 text-sm text-slate-500">
            View technician account and professional information.
          </p>

        </div>

        <NavLink
          to={`/admin/technicians/edit/${technician.id}`}
          className="flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-600"
        >
          <FiEdit size={17} />
          Edit Technician
        </NavLink>

      </div>


      {/* =====================================================
          PROFILE HEADER
      ====================================================== */}

      <div className="mb-6 overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-sm">

        <div className="h-28 bg-gradient-to-r from-blue-600 to-indigo-700" />

        <div className="px-6 pb-6 md:px-8">

          <div className="-mt-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">

            <div className="flex items-end gap-4">

              <div className="flex h-20 w-20 items-center justify-center rounded-2xl border-4 border-white bg-gradient-to-br from-blue-500 to-indigo-600 text-2xl font-bold text-white shadow-md">

                {technician.name
                  ? technician.name.charAt(0).toUpperCase()
                  : "T"}

              </div>

              <div className="pb-1">

                <h2 className="text-xl font-bold text-slate-900">
                  {technician.name}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  TECH-{String(technician.id).padStart(3, "0")}
                </p>

              </div>

            </div>

            <div className="pb-1">

              <span
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold ${
                  isActive
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-rose-50 text-rose-700"
                }`}
              >

                {isActive ? (
                  <FiCheckCircle size={15} />
                ) : (
                  <FiXCircle size={15} />
                )}

                {isActive ? "Active" : "Inactive"}

              </span>

            </div>

          </div>

        </div>

      </div>


      {/* =====================================================
          INFORMATION
      ====================================================== */}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

        {/* Contact Information */}

        <div className="rounded-2xl border border-slate-200/70 bg-white shadow-sm">

          <div className="border-b border-slate-200 px-6 py-5">

            <h3 className="text-base font-bold text-slate-900">
              Contact Information
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              Technician contact details.
            </p>

          </div>

          <div className="space-y-5 px-6 py-6">

            {/* Email */}

            <div className="flex items-start gap-4">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <FiMail size={17} />
              </div>

              <div>

                <p className="text-xs font-medium text-slate-500">
                  Email Address
                </p>

                <p className="mt-1 text-sm font-semibold text-slate-900">
                  {technician.email}
                </p>

              </div>

            </div>


            {/* Phone */}

            <div className="flex items-start gap-4">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <FiPhone size={17} />
              </div>

              <div>

                <p className="text-xs font-medium text-slate-500">
                  Phone Number
                </p>

                <p className="mt-1 text-sm font-semibold text-slate-900">
                  {technician.phone || "Not provided"}
                </p>

              </div>

            </div>


            {/* Address */}

            <div className="flex items-start gap-4">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <FiMapPin size={17} />
              </div>

              <div>

                <p className="text-xs font-medium text-slate-500">
                  Address
                </p>

                <p className="mt-1 text-sm font-semibold text-slate-900">
                  {technician.address || "Not provided"}
                </p>

              </div>

            </div>

          </div>

        </div>


        {/* Professional Information */}

        <div className="rounded-2xl border border-slate-200/70 bg-white shadow-sm">

          <div className="border-b border-slate-200 px-6 py-5">

            <h3 className="text-base font-bold text-slate-900">
              Professional Information
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              Technician work-related information.
            </p>

          </div>

          <div className="space-y-5 px-6 py-6">

            {/* Specialization */}

            <div className="flex items-start gap-4">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                <FiTool size={17} />
              </div>

              <div>

                <p className="text-xs font-medium text-slate-500">
                  Specialization
                </p>

                <p className="mt-1 text-sm font-semibold text-slate-900">
                  {technician.specialization || "Not provided"}
                </p>

              </div>

            </div>


            {/* Status */}

            <div className="flex items-start gap-4">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <FiUser size={17} />
              </div>

              <div>

                <p className="text-xs font-medium text-slate-500">
                  Account Status
                </p>

                <p className="mt-1 text-sm font-semibold text-slate-900">
                  {isActive ? "Active" : "Inactive"}
                </p>

              </div>

            </div>


            {/* Created Date */}

            <div className="flex items-start gap-4">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                <FiCalendar size={17} />
              </div>

              <div>

                <p className="text-xs font-medium text-slate-500">
                  Created At
                </p>

                <p className="mt-1 text-sm font-semibold text-slate-900">
                  {technician.created_at
                    ? new Date(
                        technician.created_at
                      ).toLocaleDateString()
                    : "Not available"}
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}