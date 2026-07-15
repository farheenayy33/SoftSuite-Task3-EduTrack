import React from "react";
import { Link } from "react-router-dom";

const TeacherCourses = () => {
  const teacher = JSON.parse(localStorage.getItem("CurrentTeacher"));

  const courses = JSON.parse(localStorage.getItem("Courses")) || [];

  const myCourses = courses.filter(
    (course) => String(course.teacherId) === String(teacher?.TeacherID),
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold">My Courses</h1>
            <p className="text-gray-500">
              Courses assigned to you by the administrator.
            </p>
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
                <th className="p-3">Course</th>
                <th>Code</th>
                <th>Department</th>
                <th>Semester</th>
                <th>Duration</th>
              </tr>
            </thead>

            <tbody>
              {myCourses.length > 0 ? (
                myCourses.map((course) => (
                  <tr key={course.id} className="border-b text-center">
                    <td className="p-3">{course.courseName}</td>
                    <td>{course.courseCode}</td>
                    <td>{course.department}</td>
                    <td>{course.semester}</td>
                    <td>{course.duration}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="text-center p-6 text-gray-500">
                    No courses assigned yet.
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

export default TeacherCourses;
