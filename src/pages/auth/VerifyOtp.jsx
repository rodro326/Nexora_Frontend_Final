import { useState } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";


function VerifyOtp() {

  const navigate = useNavigate();

  const [otp, setOtp] = useState("");
  const [email, setEmail] = useState("");


  const handleVerify = async (e) => {

    e.preventDefault();

    try {

      const response = await api.post("/verify-otp", {
        email: email,
        otp: otp,
      });


      console.log(response.data);


      alert("Email Verified Successfully");


      // Go to Login Page
      navigate("/login");


    } catch (error) {


      console.log("ERROR:", error);

      console.log("STATUS:", error.response?.status);
console.log("DATA:", error.response?.data);
console.log("ERRORS:", error.response?.data?.errors);


      alert("OTP Verification Failed");

    }

  };


  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-50">


      <div className="w-full max-w-md bg-white p-8 rounded-3xl shadow-xl border">


        <h2 className="text-3xl font-bold text-center mb-6">
          Verify Email
        </h2>


        <p className="text-center text-gray-500 mb-6">
          Enter the 6 digit OTP sent to your email
        </p>



        <form onSubmit={handleVerify}>


          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            className="w-full border p-3 rounded-xl mb-4"
          />



          <input
            type="text"
            maxLength="6"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e)=>setOtp(e.target.value)}
            className="w-full border p-3 rounded-xl mb-6 text-center text-xl tracking-widest"
          />



          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold cursor-pointer"
          >
            Verify OTP
          </button>


        </form>


      </div>


    </div>

  );

}


export default VerifyOtp;