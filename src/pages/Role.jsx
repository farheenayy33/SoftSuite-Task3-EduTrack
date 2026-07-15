import React from "react";
import { useNavigate } from "react-router-dom";
import { FaUser } from "react-icons/fa";
import { FaUserShield } from "react-icons/fa";

const ChooseRole = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-3xl">
        <h1 className="text-3xl font-bold text-center mb-8">
          Choose Your Role
        </h1>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="border rounded-xl p-6 text-center hover:shadow-lg transition">
            <h2 className="text-2xl font-bold mb-3 flex items-center justify-center gap-2">
              <FaUser className="text-blue-600" />
              <span>Student</span>
            </h2>
            <p className="mb-5 text-gray-600">Register as a student</p>

            <button
              onClick={() => navigate("/signup/user")}
              className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600"
            >
              Sign Up as student
            </button>
          </div>

          <div className="border rounded-xl p-6 text-center hover:shadow-lg transition">
            <h2 className="text-2xl font-bold mb-3 flex items-center justify-center gap-2">
              <FaUserShield className="text-blue-600" />
              <span>Admin</span>
            </h2>
            <p className="mb-5 text-gray-600">Register as an administrator</p>

            <button
              onClick={() => navigate("/signup/admin")}
              className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600"
            >
              Sign Up as Admin
            </button>
          </div>
          <div className="border rounded-xl p-6 text-center hover:shadow-lg transition">
            <h2 className="text-2xl font-bold mb-3 flex items-center justify-center gap-2">
              <FaUserShield className="text-blue-600" />
              <span>Teacher</span>
            </h2>
            <p className="mb-5 text-gray-600">Register as Teacher</p>

            <button
              onClick={() => navigate("/signup/teacher")}
              className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600"
            >
              Sign Up as Teacher
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChooseRole;
