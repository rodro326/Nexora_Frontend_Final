import { useState } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";

function VerifyOtp() {

  const navigate = useNavigate();

  const [otp, setOtp] = useState("");

  const email = localStorage.getItem("verify_email");

  const handleVerify = async (e) => {

    e.preventDefault();

    if (!email) {

      alert("Email not found. Please register again.");

      navigate("/register");

      return;

    }

    try {

      const response = await api.post("/verify-otp", {
        email,
        otp,
      });

      console.log(response.data);

      alert("Email Verified Successfully");

      localStorage.removeItem("verify_email");

      navigate("/login");

    } catch (error) {

      console.log("ERROR:", error);

      console.log("STATUS:", error.response?.status);

      console.log("DATA:", error.response?.data);

      console.log("ERRORS:", error.response?.data?.errors);

      alert(error.response?.data?.message || "OTP Verification Failed");

    }

  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 px-4 py-10">

      <div className="w-full max-w-md">

        <div className="relative bg-white/95 backdrop-blur p-8 sm:p-10 rounded-[28px] shadow-2xl shadow-indigo-950/40 border border-white/60">

          {/* Icon badge */}
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-8 h-8 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.8}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
                />
              </svg>
            </div>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-center text-slate-900 tracking-tight">
            Verify your email
          </h2>

          <p className="text-center text-slate-500 mt-2 mb-8 text-sm">
            Enter the 6-digit code we sent to your inbox
          </p>

          <form onSubmit={handleVerify}>

            <div className="mb-7 rounded-2xl bg-slate-50 border border-slate-200 px-4 py-3 text-center">

              <p className="text-xs uppercase tracking-wide text-slate-400 font-medium">
                Code sent to
              </p>

              <p className="font-semibold text-indigo-600 break-all mt-1 text-sm">
                {email}
              </p>

            </div>

            <input
              type="text"
              maxLength="6"
              placeholder="• • • • • •"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="w-full border border-slate-200 bg-slate-50 focus:bg-white p-4 rounded-2xl mb-7 text-center text-2xl font-semibold tracking-[0.6em] text-slate-800 placeholder:text-slate-300 placeholder:tracking-widest outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            />

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 active:scale-[0.99] text-white py-3.5 rounded-2xl font-semibold shadow-lg shadow-indigo-500/30 cursor-pointer transition"
            >
              Verify OTP
            </button>

          </form>

        </div>

        <p className="text-center text-slate-400 text-xs mt-6">
          Check your spam folder if you don't see the email.
        </p>

      </div>

    </div>

  );

}

export default VerifyOtp;