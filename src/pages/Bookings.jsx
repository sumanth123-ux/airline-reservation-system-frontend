// import React, { useState } from "react";
// import Api from "../services/Api";

// function Bookings() {

//   const [userId, setUserId] = useState("");
//   const [bookings, setBookings] = useState([]);

//   const fetchBookings = () => {
//     Api.get("/booking/all")
//       .then(res => {
//         const filtered = res.data.filter(
//           b => b.userId == userId
//         );
//         setBookings(filtered);
//       })
//       .catch(err => console.log(err));
//   };

//   const cancelBooking = (id) => {
//   Api.delete(`/booking/cancel/${id}`)
//     .then(() => {
//       alert("Booking Cancelled");
//       fetchBookings(); // reload list
//     });
//   };


//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>My Bookings</h2>

//       <input
//         placeholder="Enter User ID"
//         value={userId}
//         onChange={e => setUserId(e.target.value)}
//       />
//       <button onClick={fetchBookings}>Search</button>

//       {bookings.length === 0 ? (
//         <p>No bookings found</p>
//       ) : (
//         bookings.map(b => (
//           <div key={b.id} style={{ border: "1px solid blue", margin: "10px", padding: "10px" }}>
//             <p><b>Flight ID:</b> {b.flightId}</p>
//             <p><b>Seats:</b> {b.seatsBooked}</p>
//             <p><b>Total Price:</b> ₹{b.totalPrice}</p>

//             <button onClick={() => cancelBooking(b.id)}>
//                 Cancel Booking
//             </button>
            
//           </div>
//         ))
//       )}
//     </div>
//   );
// }

// export default Bookings;

import React, { useState } from "react";
import Api from "../services/Api";

function Bookings() {
  const [userId, setUserId] = useState("");
  const [bookings, setBookings] = useState([]);

  const fetchBookings = () => {
    if (!userId) {
      alert("Please Enter User ID");
      return;
    }

    Api.get(`/booking/user/${userId}`)
      .then((res) => {
        setBookings(res.data);
      })
      .catch((err) => {
        console.log(err);
        alert("No Bookings Found");
      });
  };

  const cancelBooking = (id) => {
    Api.delete(`/booking/cancel/${id}`)
      .then(() => {
        alert("Booking Cancelled Successfully");
        fetchBookings();
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <div className="mt-10 mb-10">
      <h2 className="text-3xl font-bold text-center text-blue-700 mb-8">
        My Bookings
      </h2>

      <div className="max-w-md mx-auto flex gap-3 mb-8">
        <input
          type="number"
          placeholder="Enter User ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          className="flex-1 border border-gray-300 rounded-lg px-4 py-3"
        />

        <button
          onClick={fetchBookings}
          className="bg-blue-600 text-white px-6 rounded-lg hover:bg-blue-700"
        >
          Search
        </button>
      </div>

      {bookings.length === 0 ? (
        <p className="text-center text-gray-500">
          No bookings found
        </p>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {bookings.map((b) => (
            <div
              key={b.id}
              className="bg-white shadow-lg rounded-xl p-5 border"
            >
              <h3 className="text-xl font-bold text-blue-700 mb-3">
                Booking #{b.id}
              </h3>

              <p className="mb-2">
                <span className="font-semibold">
                  Flight ID:
                </span>{" "}
                {b.flightId}
              </p>

              <p className="mb-2">
                <span className="font-semibold">
                  Seats Booked:
                </span>{" "}
                {b.seatsBooked}
              </p>

              <p className="mb-4">
                <span className="font-semibold">
                  Total Price:
                </span>{" "}
                ₹{b.totalPrice}
              </p>

              <button
                onClick={() => cancelBooking(b.id)}
                className="w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition"
              >
                Cancel Booking
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Bookings;


