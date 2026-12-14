import React, { useState } from "react";
import Api from "../services/Api";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    Api.post("/users/login", {
      email,
      password,
    }).then((res) => {
      localStorage.setItem("user", JSON.stringify(res.data));

      alert("Login Successful");

      if (res.data.email === "admin@gmail.com") {
        navigate("/admin");
      } else {
        navigate("/flights");
      }
    });
  };

  return (
    <div className="flex justify-center mt-8 mb-10">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-sm">
        <h2 className="text-3xl font-bold text-center text-blue-700 mb-6">
          User Login
        </h2>

        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border rounded-lg px-4 py-3"
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border rounded-lg px-4 py-3"
          />

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
