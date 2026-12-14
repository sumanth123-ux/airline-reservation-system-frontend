// import React from "react";
// function Navbar() {
//   return (
//     <div style={{ background: "black", color: "white", padding: "10px" }}>
//       <h2>Airline Reservation System</h2>
//     </div>
//   );
// }
// export default Navbar;

import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const logout = () => {
    localStorage.removeItem("user");
    alert("Logged Out Successfully");
    navigate("/");
  };
  return (
    <nav className="bg-blue-700 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">✈ Airline Reservation System</h1>

        <div className="flex gap-5">
          <NavLink to="/" className="hover:text-yellow-300">
            Home
          </NavLink>

          <NavLink to="/register" className="hover:text-yellow-300">
            Register
          </NavLink>

          <NavLink to="/login" className="hover:text-yellow-300">
            Login
          </NavLink>

          <NavLink to="/flights" className="hover:text-yellow-300">
            Flights
          </NavLink>

          <NavLink to="/bookings" className="hover:text-yellow-300">
            Bookings
          </NavLink>

          <NavLink to="/admin" className="hover:text-yellow-300">
            Admin
          </NavLink>
          {user && <span className="font-semibold">Welcome {user.name}</span>}
          <button
            onClick={logout}
            className="bg-red-500 px-3 py-1 rounded-lg hover:bg-red-600"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
