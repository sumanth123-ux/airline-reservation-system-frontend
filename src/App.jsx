// import { useState } from 'react'
// import './App.css'
// import Flights from './pages/Flights'
// import Register from './pages/Register'
// import Bookings from './pages/Bookings'
// import Navbar from './components/Navbar'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <Navbar />
//       <Register />
//       <Flights />
//       <Bookings />
//     </>
//   )
// }

// export default App

import Navbar from "./components/Navbar";
import Register from "./pages/Register";
import Flights from "./pages/Flights";
import Bookings from "./pages/Bookings";
import Home from "./components/Home";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import RoleSelection from "./pages/RoleSelection";
import ProtectedAdmin from "./components/ProtectedAdmin";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/roles" element={<RoleSelection />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/flights" element={<Flights />} />
        <Route path="/bookings" element={<Bookings />} />
        <Route path="/admin" element={
          <ProtectedAdmin>
            <AdminDashboard />
          </ProtectedAdmin>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

