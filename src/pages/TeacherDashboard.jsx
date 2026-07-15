import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaCheckSquare } from "react-icons/fa";

const TeacherDashboard = () => {
  const teacher = JSON.parse(localStorage.getItem("CurrentTeacher"));

  const [courses, setCourses] = useState([]);
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const allCourses = JSON.parse(localStorage.getItem("Courses")) || [];

    const allEnrollments =
      JSON.parse(localStorage.getItem("enrollments")) || [];

    const teacherCourses = allCourses.filter(
      (course) => String(course.teacherId) === String(teacher?.TeacherID),
    );

    const teacherStudents = allEnrollments.filter(
      (student) => String(student.teacherId) === String(teacher?.TeacherID),
    );

    setCourses(teacherCourses); 
    setStudents(teacherStudents);
  }, [teacher?.TeacherID]);

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-gradient-to-r from-sky-500 to-indigo-500 text-white flex justify-between items-center px-6 py-4 shadow-md">
        <Link to="/">
          <h1 className="text-2xl font-bold">EduTrack Teacher</h1>
        </Link>

        <div className="flex gap-4">
          <Link to="/blogs">
            <button className="hover:text-black transition">Blogs</button>
          </Link>

          <Link to="/">
            <button className="hover:text-black transition">Logout</button>
          </Link>
        </div>
      </nav>

      <div className="flex flex-col md:flex-row">
        <div className="bg-white md:w-64 shadow-lg p-6">
          <h2 className="text-xl font-bold text-center mb-6">Teacher Panel</h2>

          <ul className="space-y-4">
            <li className="bg-sky-500 text-white rounded-lg p-2 text-center">
              Dashboard
            </li>

            <Link to="/teacher-courses">
              <li className="hover:bg-gray-200 p-2 rounded-lg cursor-pointer">
                My Courses
              </li>
            </Link>

            <Link to="/teacher-students">
              <li className="hover:bg-gray-200 p-2 rounded-lg cursor-pointer">
                My Students
              </li>
            </Link>

            <li className="hover:bg-gray-200 p-2 rounded-lg cursor-pointer">
              Assignments
            </li>

            <li className="hover:bg-gray-200 p-2 rounded-lg cursor-pointer">
              Quizzes
            </li>

            <li className="hover:bg-gray-200 p-2 rounded-lg cursor-pointer">
              Attendance
            </li>

            <li className="hover:bg-gray-200 p-2 rounded-lg cursor-pointer">
              Grades
            </li>

            {/* <li className="hover:bg-gray-200 p-2 rounded-lg cursor-pointer">
              Settings
            </li> */}
          </ul>
        </div>

        <div className="flex-1 p-6">
          <div className="bg-white rounded-xl shadow-md p-6 mb-6">
            <h1 className="text-3xl font-bold">
              Welcome, {teacher?.TeacherName || "Teacher"}
            </h1>

            <p className="text-gray-500 mt-2">
              Manage your courses, students, assignments and quizzes from your
              dashboard.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl shadow-md p-6 text-center">
              <h2 className="font-semibold">My Courses</h2>

              <p className="text-4xl font-bold text-sky-500 mt-3">
                {courses.length}
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6 text-center">
              <h2 className="font-semibold">Students</h2>

              <p className="text-4xl font-bold text-green-500 mt-3">
                {students.length}
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6 text-center">
              <h2 className="font-semibold">Assignments</h2>

              <p className="text-4xl font-bold text-purple-500 mt-3">12</p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6 text-center">
              <h2 className="font-semibold">Quizzes</h2>

              <p className="text-4xl font-bold text-orange-500 mt-3">6</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-8">
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-bold mb-4">Recent Activity</h2>

              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <FaCheckSquare className="text-green-500 text-2xl" />
                  Assignment Uploaded
                </li>

                <li className="flex items-center gap-2">
                  <FaCheckSquare className="text-green-500 text-2xl" />
                  Quiz Published
                </li>

                <li className="flex items-center gap-2">
                  <FaCheckSquare className="text-green-500 text-2xl" />
                  Attendance Updated
                </li>

                <li className="flex items-center gap-2">
                  <FaCheckSquare className="text-green-500 text-2xl" />
                  Grades Submitted
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-bold mb-4">Teacher Profile</h2>

              <p>
                <strong>Name:</strong> {teacher?.TeacherName}
              </p>

              <p className="mt-2">
                <strong>Email:</strong> {teacher?.email}
              </p>

              <p className="mt-2">
                <strong>Role:</strong> Teacher
              </p>

              <p className="mt-2">
                <strong>Teacher ID:</strong> {teacher?.TeacherID}
              </p>
            </div>
          </div>

          
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;
