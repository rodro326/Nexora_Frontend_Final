import { useState } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";
import registerImage from "../../../pictures/register.png";

function Register() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });


  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

     const response = await api.post("/register", formData);

// Save email for OTP verification
localStorage.setItem("verify_email", formData.email);

alert("OTP sent to your email");

navigate("/verify-otp");

    } catch(error){

  console.log("ERROR:", error);

  const errors = error.response?.data?.errors;


  if(errors?.email){

    alert(errors.email[0]);

  }
  else if(errors?.password){

    alert(errors.password[0]);

  }
  else{

    alert("Registration Failed");

  }

}

  };


  return (

<div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-50 px-4 sm:px-6 py-10 sm:py-14">

{/* decorative background */}
<div className="pointer-events-none absolute -top-40 -left-32 w-[28rem] h-[28rem] rounded-full bg-blue-200/50 blur-3xl" />
<div className="pointer-events-none absolute -bottom-40 -right-32 w-[28rem] h-[28rem] rounded-full bg-indigo-200/50 blur-3xl" />
<div
  className="pointer-events-none absolute inset-0 opacity-[0.4]"
  style={{
    backgroundImage:
      "radial-gradient(#cbd5e1 1px, transparent 1px)",
    backgroundSize: "26px 26px",
  }}
/>


{/* LEFT SIDE */}

{/* <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-blue-950 to-blue-700 text-white px-16 py-12 flex-col justify-between">


<div>

<div className="flex items-center gap-3">

<div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center text-3xl">
⚡
</div>


<div>

<h1 className="text-2xl font-bold">
Molla IPS & Solar
</h1>

<p className="text-blue-200 text-sm">
House Management System
</p>

</div>

</div>



<div className="mt-16 flex justify-center">

<img
src={registerImage}
alt="solar"
className="w-[380px] object-contain"
/>

</div>



<h2 className="text-4xl font-bold mt-10 leading-tight">
Bangladesh's Most Trusted
<br/>
Power Backup Platform
</h2>


<p className="mt-5 text-blue-200 text-lg">
IPS, battery and solar solutions with professional installation and lifetime support.
</p>


</div>




<div className="grid grid-cols-3 gap-4">


<div className="bg-white/10 rounded-xl p-4 text-center">

<h3 className="text-2xl font-bold">
10K+
</h3>

<p className="text-blue-200 text-sm">
Customers
</p>

</div>



<div className="bg-white/10 rounded-xl p-4 text-center">

<h3 className="text-2xl font-bold">
5K+
</h3>

<p className="text-blue-200 text-sm">
Installations
</p>

</div>




<div className="bg-white/10 rounded-xl p-4 text-center">

<h3 className="text-2xl font-bold">
98%
</h3>

<p className="text-blue-200 text-sm">
Satisfaction
</p>

</div>


</div>


</div> */}





{/* RIGHT SIDE */}


<div className="relative w-full max-w-xl">

<div className="flex flex-col items-center text-center mb-8 sm:mb-10">

  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-3xl shadow-lg shadow-blue-500/30 mb-4">
    ⚡
  </div>

  <span className="font-semibold text-gray-500 text-sm tracking-wide uppercase mb-2">
    Molla IPS & Solar
  </span>

  <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight">
  Create your account
  </h1>

  <p className="text-gray-500 mt-3 text-lg">
  Join Molla IPS & Solar — free forever for customers.
  </p>

</div>



<form
onSubmit={handleSubmit}
className="bg-white border border-gray-100 rounded-3xl shadow-xl shadow-blue-900/5 p-6 sm:p-10"
>


<label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
Full Name
</label>


<input
type="text"
name="name"
placeholder="Your name"
value={formData.name}
onChange={handleChange}
className="w-full mt-2 mb-6 px-5 py-4 text-lg rounded-2xl border border-gray-200 bg-gray-50 text-gray-900 placeholder:text-gray-400 outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
/>



<label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
Email Address
</label>


<input
type="email"
name="email"
placeholder="your@email.com"
value={formData.email}
onChange={handleChange}
className="w-full mt-2 mb-6 px-5 py-4 text-lg rounded-2xl border border-gray-200 bg-gray-50 text-gray-900 placeholder:text-gray-400 outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
/>



<div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 mb-6">

<div>
<label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
Password
</label>

<input
type="password"
name="password"
placeholder="Min. 8 characters"
value={formData.password}
onChange={handleChange}
className="w-full mt-2 px-5 py-4 text-lg rounded-2xl border border-gray-200 bg-gray-50 text-gray-900 placeholder:text-gray-400 outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
/>
</div>

<div>
<label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
Confirm Password
</label>

<input
type="password"
name="password_confirmation"
placeholder="Re-enter password"
value={formData.password_confirmation}
onChange={handleChange}
className="w-full mt-2 px-5 py-4 text-lg rounded-2xl border border-gray-200 bg-gray-50 text-gray-900 placeholder:text-gray-400 outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
/>
</div>

</div>



<label className="flex gap-3 items-center mb-8 cursor-pointer select-none">

<input
  type="checkbox"
  className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
/>

<span className="text-base text-gray-600">
I agree to Terms & Conditions
</span>

</label>




<button
  type="submit"
  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 active:scale-[0.99] text-white py-4 sm:py-5 rounded-2xl font-semibold text-lg sm:text-xl shadow-lg shadow-blue-500/25 cursor-pointer transition"
>
  Create Account →
</button>




<p className="text-center mt-7 text-gray-600 text-base">

Already have an account?

<span
  onClick={() => navigate("/login")}
  className="text-blue-600 font-semibold ml-2 cursor-pointer hover:text-blue-700"
>
  Sign in
</span>

</p>
</form>


</div>


</div>


  );

}


export default Register;