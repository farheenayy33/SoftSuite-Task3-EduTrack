import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const AvailableCourses = () => {
  const [courses, setCourses] = useState([]);
  const currentUser = JSON.parse(localStorage.getItem("CurrentUser"));
  const navigate = useNavigate();

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("Courses")) || [];
    setCourses(data);
  }, []);

  const enroll = (course) => {
    let enrollments = JSON.parse(localStorage.getItem("enrollments")) || [];

    const exists = enrollments.some(
      (e) =>
        String(e.studentId) === String(currentUser.id) &&
        String(e.courseId) === String(course.id),
    );

    if (exists) {
      alert("Already enrolled!");
      return;
    }

    enrollments.push({
      id: Date.now(),

      studentId: currentUser.id,
      studentName: currentUser.UserName,
      studentEmail: currentUser.email,
      courseId: course.id,
      courseName: course.courseName,
      teacherId: course.teacherId,
      teacherName: course.teacherName,
    });

    localStorage.setItem("enrollments", JSON.stringify(enrollments));

    alert("Enrolled Successfully!");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Available Courses</h1>

          <p className="text-gray-500 mt-1">
            Browse and enroll in available courses.
          </p>
        </div>

        <button
          onClick={() => navigate("/student-dashboard")}
          className="bg-gradient-to-r from-sky-500 to-indigo-500 text-white px-5 py-2 rounded-lg hover:opacity-90"
        >
          ← Back to Dashboard
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.length === 0 ? (
          <p className="text-xl text-gray-600">No courses available.</p>
        ) : (
          courses.map((course) => (
            <div key={course.id} className="bg-white rounded-xl shadow-md p-5">
              <h2 className="text-xl font-bold">{course.courseName}</h2>

              <p className="mt-2">
                <b>Course Code:</b> {course.courseCode}
              </p>

              <p>
                <b>Department:</b> {course.department}
              </p>

              <p>
                <b>Semester:</b> {course.semester}
              </p>

              <p>
                <b>Duration:</b> {course.duration}
              </p>

              <p>
                <b>Teacher:</b>{" "}
                {course.teacherName ? course.teacherName : "Not Assigned"}
              </p>

              <button
                onClick={() => enroll(course)}
                className="mt-5 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
              >
                Enroll
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AvailableCourses;
