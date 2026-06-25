import { BrowserRouter, Routes, Route } from "react-router-dom";
import Signup from "../pages/signup";
import Login from "../pages/Login";
import Home from "../pages/Home";



const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;