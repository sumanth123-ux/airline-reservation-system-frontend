import { Navigate } from "react-router-dom";

function ProtectedAdmin({ children }) {

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (user.email !== "admin@gmail.com") {
    return <Navigate to="/" />;
  }

  return children;
}

export default ProtectedAdmin;
