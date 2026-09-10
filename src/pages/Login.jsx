import { useState } from "react";
import { useNavigate } from "react-router-dom";
import earthLogo from "../assets/earth.png";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!formData.email || !formData.password) {
      alert("Please fill all fields.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Login failed");
        return;
      }

      // Save logged in user
      localStorage.setItem("user", JSON.stringify(data.user));

      alert("Login Successful 🌿");

      // Redirect to Home page
      navigate("/");

    } catch (error) {
      console.error(error);
      alert("Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">

      {/* LEFT */}
      <div className="hidden md:flex w-1/2 flex-col items-center justify-center bg-green-50 p-10">

        <img src={earthLogo} alt="logo" className="w-24 mb-6" />

        <h1 className="text-3xl font-bold text-green-700 text-center">
          Welcome to Dharticare 🌍
        </h1>

        <p className="text-gray-600 mt-4 text-center max-w-sm">
          Connect, share and grow while protecting our planet 🌱
          Track your eco actions, earn rewards 🎁 and use AI to live sustainably.
        </p>

        <div className="mt-8 bg-white p-6 rounded-xl shadow-md text-center">
          <h3 className="text-lg font-semibold text-green-700">
            🌿 Your Eco Journey Starts Here
          </h3>

          <p className="text-sm text-gray-500 mt-2">
            Save nature. Earn points. Get AI guidance.
          </p>
        </div>

      </div>

      {/* RIGHT */}
      <div className="flex w-full md:w-1/2 items-center justify-center bg-white">

        <div className="w-96 p-8 border rounded-md shadow-md">

          <div className="flex flex-col items-center mb-6">
            <img src={earthLogo} alt="logo" className="w-12 mb-2" />
            <h2 className="text-2xl font-semibold text-green-700">
              Dharticare 🌿
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
            />

            <button
              type="submit"
              disabled={loading}
              className="bg-green-500 text-white p-3 rounded-md hover:bg-green-600 disabled:bg-green-300"
            >
              {loading ? "Logging in..." : "Log in"}
            </button>

          </form>

          <p className="text-sm text-center mt-4">
            Don't have an account?{" "}
            <span
              onClick={() => navigate("/signup")}
              className="text-green-600 cursor-pointer hover:underline"
            >
              Sign up
            </span>
          </p>

        </div>

      </div>

    </div>
  );
};

export default Login;