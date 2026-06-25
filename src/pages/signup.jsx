import { useState } from "react";
import earthLogo from "../assets/earth.png";

const Signup = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen flex">

      {/* LEFT SIDE */}
      <div className="hidden md:flex w-1/2 flex-col items-center justify-center bg-green-50 p-10">
        
        <img src={earthLogo} alt="logo" className="w-24 mb-6" />

        <h1 className="text-3xl font-bold text-green-700 text-center">
          Join Dharticare 🌍
        </h1>

        <p className="text-gray-600 mt-4 text-center max-w-sm">
          Be part of a community that cares for Earth 🌱  
          Earn rewards 🎁 and use AI for eco living.
        </p>

      </div>

      {/* RIGHT SIDE */}
      <div className="flex w-full md:w-1/2 items-center justify-center bg-white">

        <div className="w-96 p-8 border rounded-md">

          <div className="flex flex-col items-center mb-6">
            <img src={earthLogo} alt="logo" className="w-12 mb-2" />
            <h2 className="text-2xl font-semibold text-green-700">
              Dharticare 🌿
            </h2>
          </div>

          <form className="flex flex-col gap-4">

            <input
              type="text"
              name="username"
              placeholder="Username"
              onChange={handleChange}
              className="p-3 border rounded-md"
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              onChange={handleChange}
              className="p-3 border rounded-md"
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleChange}
              className="p-3 border rounded-md"
            />

            <button className="bg-green-500 text-white p-3 rounded-md">
              Sign up
            </button>
          </form>

        </div>
      </div>
    </div>
  );
};

export default Signup;