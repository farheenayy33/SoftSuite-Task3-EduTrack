import React from "react";
import { Link } from "react-router-dom";

const TeacherStudents = () => {
  const teacher = JSON.parse(localStorage.getItem("CurrentTeacher"));

  const enrollments = JSON.parse(localStorage.getItem("enrollments")) || [];

  const myStudents = enrollments.filter(
    (student) => String(student.teacherId) === String(teacher?.TeacherID),
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold">My Students</h1>

            <p className="text-gray-500">Students enrolled in your courses.</p>
          </div>

          <Link to="/teacher-dashboard">
            <button className="bg-gradient-to-r from-sky-500 to-indigo-500 text-white px-5 py-2 rounded-lg hover:opacity-90">
              ← Back to Dashboard
            </button>
          </Link>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 overflow-x-auto">
          <table className="w-full">
            <thead className="bg-sky-500 text-white">
              <tr>
                <th className="p-3">Student Name</th>
                <th>Email</th>
                <th>Course</th>
                <th>Teacher</th>
              </tr>
            </thead>

            <tbody>
              {myStudents.length > 0 ? (
                myStudents.map((student) => (
                  <tr key={student.id} className="border-b text-center">
                    <td className="p-3">{student.studentName}</td>

                    <td>{student.studentEmail || "N/A"}</td>

                    <td>{student.courseName}</td>

                    <td>{student.teacherName}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="text-center p-6 text-gray-500">
                    No students enrolled yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TeacherStudents;
