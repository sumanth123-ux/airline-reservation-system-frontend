// import React, { useEffect, useState } from "react";
// import Api from "../services/Api";

// function Flights() {

//   const [flights, setFlights] = useState([]);
//   const [selectedFlight, setSelectedFlight] = useState(null);
//   const [userId, setUserId] = useState("");
//   const [seats, setSeats] = useState("");

//   useEffect(() => {
//     Api.get("/flights/all").then(res => setFlights(res.data));
//   }, []);

//   const handleBooking = () => {
//     Api.post("/booking/book", {
//       userId: userId,
//       flightId: selectedFlight.id,
//       seatsBooked: seats
//     })
//     .then(() => alert("Booking Successful"))
//     .catch(err => alert(err.response.data.message));
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Available Flights</h2>

//       {flights.map(f => (
//         <div key={f.id} style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
//           <p><b>Flight:</b> {f.flightName}</p>
//           <p><b>Route:</b> {f.source} → {f.destination}</p>
//           <p><b>Date:</b> {f.travelDate}</p>
//           <p><b>Price:</b> ₹{f.price}</p>
//           <p><b>Seats:</b> {f.seatsAvailable}</p>

//           <button onClick={() => setSelectedFlight(f)}>Book</button>
//         </div>
//       ))}

//       {selectedFlight && (
//         <div style={{ marginTop: "20px", border: "1px solid green", padding: "10px" }}>
//           <h3>Booking for {selectedFlight.flightName}</h3>

//           <input
//             placeholder="User ID"
//             value={userId}
//             onChange={e => setUserId(e.target.value)}
//           /><br/><br/>

//           <input
//             placeholder="Seats"
//             value={seats}
//             onChange={e => setSeats(e.target.value)}
//           /><br/><br/>

//           <button onClick={handleBooking}>Confirm Booking</button>
//         </div>
//       )}
//     </div>
//   );
// }

// export default Flights;
import React, { useEffect, useState } from "react";
import Api from "../services/Api";

function Flights() {
  const [flights, setFlights] = useState([]);
  const [selectedFlight, setSelectedFlight] = useState(null);
  // const [userId, setUserId] = useState("");
  const [seats, setSeats] = useState("");
  const [searchSource, setSearchSource] = useState("");
  const [searchDestination, setSearchDestination] = useState("");
  const [searchDate, setSearchDate] = useState("");

  useEffect(() => {
    Api.get("/flights/all")
      .then((res) => setFlights(res.data))
      .catch((err) => console.log(err));
  }, []);
  const searchFlights = () => {
    Api.get("/flights/search", {
      params: {
        source: searchSource,
        destination: searchDestination,
        travelDate: searchDate,
      },
    })
      .then((res) => {
        setFlights(res.data);
      })
      .catch((err) => {
        console.log(err);
        alert("No Flights Found");
      });
  };

  const handleBooking = () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      alert("Please Login First");
      return;
    }
    Api.post("/booking/book", {
      userId: user.id,
      flightId: Number(selectedFlight.id),
      seatsBooked: Number(seats),
    })
      .then(() => {
        alert("Booking Successful");

        // setUserId("");
        setSeats("");
        setSelectedFlight(null);

        Api.get("/flights/all").then((res) => setFlights(res.data));
      })
      .catch((err) => alert(err.response?.data?.message || "Booking Failed"));
  };

  return (
    <div className="mt-10">
      <h2 className="text-3xl font-bold text-center text-blue-700 mb-8">
        Available Flights
      </h2>
      <div className="bg-white shadow-lg rounded-xl p-5 mb-8">
        <h3 className="text-xl font-bold mb-4">Search Flights</h3>

        <div className="grid md:grid-cols-4 gap-4">
          <input
            type="text"
            placeholder="Source"
            value={searchSource}
            onChange={(e) => setSearchSource(e.target.value)}
            className="border rounded-lg p-3"
          />

          <input
            type="text"
            placeholder="Destination"
            value={searchDestination}
            onChange={(e) => setSearchDestination(e.target.value)}
            className="border rounded-lg p-3"
          />

          <input
            type="date"
            value={searchDate}
            onChange={(e) => setSearchDate(e.target.value)}
            className="border rounded-lg p-3"
          />

          <button
            onClick={searchFlights}
            className="bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Search
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {flights.map((f) => (
          <div
            key={f.id}
            className="bg-white shadow-lg rounded-xl p-5 border hover:shadow-xl transition"
          >
            <h3 className="text-xl font-bold text-blue-700 mb-3">
              ✈ {f.flightName}
            </h3>
            <div className="border-t mt-3 pt-3">
              <p className="mb-2">
                <span className="font-semibold">Route:</span> {f.source} →{" "}
                {f.destination}
              </p>

              <p className="mb-2">
                <span className="font-semibold">Date:</span> {f.travelDate}
              </p>

              <p className="mb-2">
                <span className="font-semibold">Price:</span> ₹{f.price}
              </p>

              <p className="mb-4">
                <span className="font-semibold">Available Seats:</span>{" "}
                {f.seatsAvailable}
              </p>

              <button
                onClick={() => setSelectedFlight(f)}
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Book Flight
              </button>
            </div>
          </div>
        ))}
      </div>

      {selectedFlight && (
        <div className="max-w-md mx-auto mt-10 bg-white shadow-xl rounded-xl p-6 border">
          <h3 className="text-2xl font-bold text-green-700 mb-4 text-center">
            Booking : {selectedFlight.flightName}
          </h3>

          {/* <input
            type="number"
            placeholder="Enter User ID"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            className="w-full border rounded-lg px-4 py-3 mb-4"
          /> */}

          <input
            type="number"
            placeholder="Number of Seats"
            value={seats}
            onChange={(e) => setSeats(e.target.value)}
            className="w-full border rounded-lg px-4 py-3 mb-4"
          />

          <button
            onClick={handleBooking}
            className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
          >
            Confirm Booking
          </button>
        </div>
      )}
    </div>
  );
}

export default Flights;
