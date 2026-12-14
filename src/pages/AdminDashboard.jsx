import React, { useEffect, useState } from "react";
import Api from "../services/Api";

function AdminDashboard() {
    
    const user = JSON.parse(
    localStorage.getItem("user")
  );

  if(!user || user.email !== "admin@gmail.com"){
      return (
        <h1 className="text-center text-red-600 text-3xl mt-10">
          Access Denied
        </h1>
      );
    }

  const [flights, setFlights] = useState([]);

  const [editId, setEditId] = useState(null);

  const [flightName, setFlightName] = useState("");
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [price, setPrice] = useState("");
  const [seatsAvailable, setSeatsAvailable] = useState("");

  const loadFlights = () => {
    Api.get("/flights/all")
      .then((res) => setFlights(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    loadFlights();
  }, []);

  const resetForm = () => {
    setFlightName("");
    setSource("");
    setDestination("");
    setTravelDate("");
    setPrice("");
    setSeatsAvailable("");
    setEditId(null);
  };

  const saveFlight = () => {

    const flightData = {
      flightName,
      source,
      destination,
      travelDate,
      price,
      seatsAvailable,
    };

    if (editId) {

      Api.put(`/flights/update/${editId}`, flightData)
        .then(() => {
          alert("Flight Updated Successfully");
          resetForm();
          loadFlights();
        })
        .catch((err) => console.log(err));

    } else {

      Api.post("/flights/add", flightData)
        .then(() => {
          alert("Flight Added Successfully");
          resetForm();
          loadFlights();
        })
        .catch((err) => console.log(err));
    }
  };

  const editFlight = (flight) => {

    setFlightName(flight.flightName);
    setSource(flight.source);
    setDestination(flight.destination);
    setTravelDate(flight.travelDate);
    setPrice(flight.price);
    setSeatsAvailable(flight.seatsAvailable);

    setEditId(flight.id);
  };

  const deleteFlight = (id) => {

    if (!window.confirm("Delete this flight?")) {
      return;
    }

    Api.delete(`/flights/delete/${id}`)
      .then(() => {
        alert("Flight Deleted");
        loadFlights();
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="mt-12">

      <h2 className="text-4xl font-bold text-center text-red-600 mb-8">
        Admin Dashboard
      </h2>

      {/* Form */}

      <div className="bg-white shadow-xl rounded-xl p-6 mb-10">

        <h3 className="text-2xl font-bold mb-5">
          {editId ? "Update Flight" : "Add Flight"}
        </h3>

        <div className="grid md:grid-cols-2 gap-4">

          <input
            type="text"
            placeholder="Flight Name"
            value={flightName}
            onChange={(e) => setFlightName(e.target.value)}
            className="border rounded-lg p-3"
          />

          <input
            type="text"
            placeholder="Source"
            value={source}
            onChange={(e) => setSource(e.target.value)}
            className="border rounded-lg p-3"
          />

          <input
            type="text"
            placeholder="Destination"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="border rounded-lg p-3"
          />

          <input
            type="date"
            value={travelDate}
            onChange={(e) => setTravelDate(e.target.value)}
            className="border rounded-lg p-3"
          />

          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="border rounded-lg p-3"
          />

          <input
            type="number"
            placeholder="Seats Available"
            value={seatsAvailable}
            onChange={(e) => setSeatsAvailable(e.target.value)}
            className="border rounded-lg p-3"
          />

        </div>

        <div className="flex gap-4 mt-5">

          <button
            onClick={saveFlight}
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
          >
            {editId ? "Update Flight" : "Add Flight"}
          </button>

          <button
            onClick={resetForm}
            className="bg-gray-500 text-white px-6 py-3 rounded-lg hover:bg-gray-600"
          >
            Clear
          </button>

        </div>

      </div>

      {/* Flights */}

      <h3 className="text-3xl font-bold mb-6 text-center">
        Manage Flights
      </h3>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {flights.map((flight) => (

          <div
            key={flight.id}
            className="bg-white shadow-lg rounded-xl p-5 border"
          >

            <h3 className="text-xl font-bold text-blue-700 mb-3">
              ✈ {flight.flightName}
            </h3>

            <p>
              <strong>Source:</strong> {flight.source}
            </p>

            <p>
              <strong>Destination:</strong> {flight.destination}
            </p>

            <p>
              <strong>Date:</strong> {flight.travelDate}
            </p>

            <p>
              <strong>Price:</strong> ₹{flight.price}
            </p>

            <p>
              <strong>Seats:</strong> {flight.seatsAvailable}
            </p>

            <div className="flex gap-3 mt-4">

              <button
                onClick={() => editFlight(flight)}
                className="flex-1 bg-yellow-500 text-white py-2 rounded-lg hover:bg-yellow-600"
              >
                Edit
              </button>

              <button
                onClick={() => deleteFlight(flight.id)}
                className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700"
              >
                Delete
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default AdminDashboard;