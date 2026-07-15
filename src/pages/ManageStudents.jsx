import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaEdit, FaTrash } from "react-icons/fa";

const ManageStudents = () => {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("UserData")) || [];
    setStudents(data);
  }, []);

  const deleteStudent = (id) => {
    if (!window.confirm("Delete this student?")) return;

    const updated = students.filter((s) => s.id !== id);
    setStudents(updated);
    localStorage.setItem("UserData", JSON.stringify(updated));

    const current = JSON.parse(localStorage.getItem("CurrentUser"));

    if (current?.id === id) {
      localStorage.removeItem("CurrentUser");
    }
  };

  const filtered = students.filter(
    (s) =>
      s.UserName.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase()),
  );

  const enrollments = JSON.parse(localStorage.getItem("enrollments")) || [];

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-blue-100 rounded-lg p-5 flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold">Manage Students</h1>

            <p className="text-gray-600 mt-1">
              Total Students: {students.length}
            </p>
          </div>

          <Link
            to="/admin-dashboard"
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
          >
            Back
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow p-5 mb-6">
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div className="bg-white rounded-lg shadow overflow-x-auto">
          <table className="w-full">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="p-3">#</th>
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Enrolled Courses</th>
                <th className="p-3">Status</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>

            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center p-8">
                    No Students Found
                  </td>
                </tr>
              ) : (
                filtered.map((student, index) => {
                  const studentEnrollments = enrollments.filter(
                    (e) => e.studentId === student.id,
                  );

                  return (
                    <tr key={student.id} className="border-b text-center">
                      <td className="p-3">{index + 1}</td>

                      <td>{student.UserName}</td>

                      <td>{student.email}</td>

                      <td>
                        <span className="font-semibold text-blue-600">
                          {studentEnrollments.length}
                        </span>
                      </td>

                      <td>
                        <span className="text-green-600 font-semibold">
                          {student.status || "Active"}
                        </span>
                      </td>

                      <td>
                        <div className="flex justify-center gap-3">
                          {/* <button
                            className="text-blue-600 hover:text-blue-800"
                            onClick={() =>
                              alert("Edit page will be added next.")
                            }
                          >
                            <FaEdit />
                          </button> */}

                          <button
                            className="text-red-600 hover:text-red-800"
                            onClick={() => deleteStudent(student.id)}
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManageStudents;
