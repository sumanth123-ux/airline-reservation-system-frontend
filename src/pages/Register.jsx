// import React, { useState } from "react";
// import Api from "../services/Api";

// function Register() {

//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     Api.post("/users/register", {
//       name,
//       email,
//       password
//     })
//     .then(() => {
//       alert("User Registered Successfully");
//       setName("");
//       setEmail("");
//       setPassword("");
//     })
//     .catch(err => alert(err.response.data.message));
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>User Registration</h2>

//       <form onSubmit={handleSubmit}>
//         <input
//           placeholder="Name"
//           value={name}
//           onChange={e => setName(e.target.value)}
//         /><br/><br/>

//         <input
//           placeholder="Email"
//           value={email}
//           onChange={e => setEmail(e.target.value)}
//         /><br/><br/>

//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={e => setPassword(e.target.value)}
//         /><br/><br/>

//         <button type="submit">Register</button>
//       </form>
//     </div>
//   );
// }

// export default Register;
import React, { useState } from "react";
import Api from "../services/Api";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    Api.post("/users/register", {
      name,
      email,
      password,
    })
      .then(() => {
        alert("User Registered Successfully");
        setName("");
        setEmail("");
        setPassword("");
      })
      .catch((err) =>
        alert(err.response?.data?.message || "Registration Failed"),
      );
  };

  return (
    <div className="flex justify-center mt-6 mb-6">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-sm">
        <h2 className="text-3xl font-bold text-center text-blue-700 mb-6">
          User Registration
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            type="submit"
            className="w-full bg-blue-700 text-white py-3 rounded-lg font-semibold hover:bg-blue-800 transition"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;
