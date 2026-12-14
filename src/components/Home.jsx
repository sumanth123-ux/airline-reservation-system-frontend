// import React from "react";
// import { useNavigate } from "react-router-dom";
// function Home() {
//   const navigate = useNavigate();
//   return (
//     <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20">
//       <div className="text-center">
//         <h1 className="text-5xl font-bold mb-4">✈ Book Your Dream Flight</h1>

//         <p className="text-xl">
//           Fast, Secure and Affordable Airline Reservations
//         </p>

//         <button
//           onClick={() => navigate("/roles")}
//           className="rounded-lg bg-white px-6 py-2.5 text-sm font-semibold text-black shadow-sm transition-all duration-200 hover:bg-gray-100 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
//         >
//           Get Started
//         </button>
//       </div>
//       <div className="py-16 bg-white">
//         <h2 className="text-3xl font-bold text-center mb-10">Why Choose Us?</h2>

//         <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
//           <div className="shadow-lg rounded-xl p-6 text-center">
//             <h3 className="text-xl font-bold mb-3">✈ Easy Flight Booking</h3>
//             <p>Book flights quickly with a simple process.</p>
//           </div>

//           <div className="shadow-lg rounded-xl p-6 text-center">
//             <h3 className="text-xl font-bold mb-3">💳 Secure Payments</h3>
//             <p>Safe and reliable booking experience.</p>
//           </div>

//           <div className="shadow-lg rounded-xl p-6 text-center">
//             <h3 className="text-xl font-bold mb-3">🎯 Best Experience</h3>
//             <p>Manage flights and bookings easily.</p>
//           </div>
//         </div>

//         <div className="bg-slate-100 py-16">
//           <h2 className="text-3xl font-bold text-center mb-10">How It Works</h2>

//           <div className="flex justify-center gap-10 flex-wrap">
//             <div className="bg-white p-6 rounded-xl shadow-md">1️⃣ Register</div>

//             <div className="bg-white p-6 rounded-xl shadow-md">2️⃣ Login</div>

//             <div className="bg-white p-6 rounded-xl shadow-md">
//               3️⃣ Search Flights
//             </div>

//             <div className="bg-white p-6 rounded-xl shadow-md">
//               4️⃣ Book Flight
//             </div>
//           </div>
//         </div>
//       </div>
//       <div className="bg-gray-900 text-white text-center py-6">
//           © 2026 Airline Reservation System | Built using React & Spring Boot
//       </div>
//     </div>
//   );
// }

// export default Home;
import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <>
      {/* Hero Section */}

      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-24">
        <div className="text-center">
          <h1 className="text-5xl font-bold mb-4">✈ Book Your Dream Flight</h1>

          <p className="text-xl mb-8">
            Fast, Secure and Affordable Airline Reservations
          </p>

          <button
            onClick={() => navigate("/roles")}
            className="rounded-lg bg-white px-6 py-3 font-semibold text-black shadow-lg hover:bg-gray-100"
          >
            Get Started
          </button>
        </div>
      </div>

      {/* Why Choose Us */}

      <div className="py-16 bg-white">
        <h2 className="text-3xl font-bold text-center mb-10">Why Choose Us?</h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
          <div className="shadow-lg rounded-xl p-6 text-center">
            <h3 className="text-xl font-bold mb-3">✈ Easy Flight Booking</h3>
            <p>Book flights quickly with a simple process.</p>
          </div>

          <div className="shadow-lg rounded-xl p-6 text-center">
            <h3 className="text-xl font-bold mb-3">💳 Secure Payments</h3>
            <p>Safe and reliable booking experience.</p>
          </div>

          <div className="shadow-lg rounded-xl p-6 text-center">
            <h3 className="text-xl font-bold mb-3">🎯 Best Experience</h3>
            <p>Manage flights and bookings easily.</p>
          </div>
        </div>
      </div>

      {/* How It Works */}

      <div className="bg-slate-100 py-16">
        <h2 className="text-3xl font-bold text-center mb-10">How It Works</h2>

        <div className="flex justify-center gap-10 flex-wrap">
          <div className="bg-white p-6 rounded-xl shadow-md">1️⃣ Register</div>

          <div className="bg-white p-6 rounded-xl shadow-md">2️⃣ Login</div>

          <div className="bg-white p-6 rounded-xl shadow-md">
            3️⃣ Search Flights
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md">
            4️⃣ Book Flight
          </div>
        </div>
      </div>

      {/* Footer */}

      <div className="bg-gray-900 text-white text-center py-6">
        © 2026 Airline Reservation System
        <br />
        Built using React, Spring Boot & MySQL
      </div>
    </>
  );
}

export default Home;
