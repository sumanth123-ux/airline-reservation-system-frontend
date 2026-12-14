import { useNavigate } from "react-router-dom";

function RoleSelection() {

  const navigate = useNavigate();

  return (
    <div className="flex justify-center gap-10 mt-20">

      <button
        onClick={() => navigate("/register")}
        className="bg-blue-600 text-white px-10 py-6 rounded-xl"
      >
        User Portal
      </button>

      <button
        onClick={() => navigate("/login")}
        className="bg-red-600 text-white px-10 py-6 rounded-xl"
      >
        Admin Portal
      </button>

    </div>
  );
}

export default RoleSelection;