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

      await api.post("/register", formData);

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

<div className="min-h-screen justify-center flex bg-white">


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


<div className="w-full lg:w-1/2 flex items-center justify-center px-12">

<div className="w-full max-w-xl">


<h1 className="text-4xl font-bold text-gray-900">
Create your account
</h1>


<p className="text-gray-500 mt-3 text-lg">
Join Molla IPS & Solar — free forever for customers.
</p>



<form
onSubmit={handleSubmit}
className="mt-8 bg-white border border-gray-200 rounded-3xl shadow-xl p-10"
>


<label className="font-semibold text-gray-700">
Full Name
</label>


<input
type="text"
name="name"
placeholder="Your name"
value={formData.name}
onChange={handleChange}
className="w-full mt-2 mb-5 p-4 rounded-xl border border-gray-200"
/>



<label className="font-semibold text-gray-700">
Email Address
</label>


<input
type="email"
name="email"
placeholder="your@email.com"
value={formData.email}
onChange={handleChange}
className="w-full mt-2 mb-5 p-4 rounded-xl border border-gray-200"
/>



<label className="font-semibold text-gray-700">
Password
</label>


<input
type="password"
name="password"
placeholder="Minimum 8 characters"
value={formData.password}
onChange={handleChange}
className="w-full mt-2 mb-5 p-4 rounded-xl border border-gray-200"
/>




<label className="font-semibold text-gray-700">
Confirm Password
</label>


<input
type="password"
name="password_confirmation"
placeholder="Re-enter password"
value={formData.password_confirmation}
onChange={handleChange}
className="w-full mt-2 mb-5 p-4 rounded-xl border border-gray-200"
/>



<div className="flex gap-2 items-center mb-6">

<input type="checkbox"/>

<span>
I agree to Terms & Conditions
</span>

</div>




<button
  type="submit"
  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-semibold text-lg cursor-pointer"
>
  Create Account →
</button>




<p className="text-center mt-6 text-gray-600">

Already have an account?

<span
  onClick={() => navigate("/login")}
  className="text-blue-600 ml-2 cursor-pointer"
>
  Sign in
</span>

</p>
</form>


</div>


</div>


</div>


  );

}


export default Register;