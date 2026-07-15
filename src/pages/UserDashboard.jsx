import React from "react";
import { Link } from "react-router-dom";
import { FaCheckSquare } from "react-icons/fa";
const UserDashboard = () => {
 const user = JSON.parse(localStorage.getItem("CurrentUser"));

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-gradient-to-r from-sky-500 to-indigo-500 text-white flex justify-between items-center px-6 py-4 shadow-md">
        <Link to="/">
          <h1 className="text-2xl font-bold">EduTrack</h1>
        </Link>

        <div className="flex gap-4">
          <Link to="/blogs">
            <button className="hover:text-black">Blogs</button>
          </Link>
          <Link to="/">
            <button className="hover:text-black">Logout</button>
          </Link>
        </div>
      </nav>

      <div className="flex flex-col md:flex-row">
        <div className="bg-white md:w-64 shadow-lg p-6">
          <h2 className="text-xl font-bold mb-6 text-center">
            Student Dashboard
          </h2>

          <ul className="space-y-5 font-medium">
            <li className="bg-sky-500 text-white rounded-lg p-3 text-center">
              Dashboard
            </li>

            <Link to="/student-dashboard/available-courses">
              <li className="hover:bg-gray-200 rounded-lg p-2 cursor-pointer ">
                Available Courses
              </li>
            </Link>
            <Link to="/student-dashboard/my-courses">
              <li className="hover:bg-gray-200 rounded-lg p-2 cursor-pointer">
                My Courses
              </li>
            </Link>

            <li className="hover:bg-gray-200 rounded-lg p-2 cursor-pointer">
              Attendance
            </li>

            <li className="hover:bg-gray-200 rounded-lg p-2 cursor-pointer">
              Grades
            </li>

            {/* <li className="hover:bg-gray-200 rounded-lg p-2 cursor-pointer">
              Settings
            </li> */}
          </ul>
        </div>

        <div className="flex-1 p-6">
          <div className="bg-white rounded-xl shadow-md p-6 mb-6">
            <h1 className="text-3xl font-bold">
              Welcome, {user?.UserName || "Student"}
            </h1>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl shadow-md p-6 text-center">
              <h2 className="text-lg font-semibold">Courses</h2>

              <p className="text-4xl mt-3 font-bold text-sky-500">6</p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6 text-center">
              <h2 className="text-lg font-semibold">Attendance</h2>

              <p className="text-4xl mt-3 font-bold text-green-500">92%</p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6 text-center">
              <h2 className="text-lg font-semibold">Assignments</h2>

              <p className="text-4xl mt-3 font-bold text-purple-500">5</p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6 text-center">
              <h2 className="text-lg font-semibold">GPA</h2>

              <p className="text-4xl mt-3 font-bold text-orange-500">3.8</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-8">
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-bold mb-4">Recent Activities</h2>

              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <FaCheckSquare className="text-green-500 text-2xl" />
                  Assignment Submitted
                </li>

                <li className="flex items-center gap-2">
                  <FaCheckSquare className="text-green-500 text-2xl" />
                  Attendance Updated
                </li>

                <li className="flex items-center gap-2">
                  <FaCheckSquare className="text-green-500 text-2xl" /> Quiz
                  Completed
                </li>

                <li className="flex items-center gap-2">
                  <FaCheckSquare className="text-green-500 text-2xl" />
                  Fee Paid
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-bold mb-4">My Profile</h2>

              <p>
                <strong>Name:</strong> {user?.UserName}
              </p>

              <p className="mt-2">
                <strong>Email:</strong> {user?.email}
              </p>

              <p className="mt-2">
                <strong>Role:</strong> Student
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
