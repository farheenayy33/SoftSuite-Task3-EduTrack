import  { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const MyCourses = () => {
  const [myCourses, setMyCourses] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("CurrentUser"));

    const enrollments = JSON.parse(localStorage.getItem("enrollments")) || [];

    const courses = JSON.parse(localStorage.getItem("Courses")) || [];

    const enrolled = enrollments

      .filter((e) => String(e.studentId) === String(currentUser?.id))

      .map((e) => {
        const course = courses.find((c) => c.id === e.courseId);

        return course ? { ...course } : null;
      })

      .filter(Boolean);

    setMyCourses(enrolled);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">My Courses</h1>

          <p className="text-gray-500 mt-1">
            View all the courses you have enrolled in.
          </p>
        </div>

        <button
          onClick={() => navigate("/student-dashboard")}
          className="bg-gradient-to-r from-sky-500 to-indigo-500 text-white px-5 py-2 rounded-lg hover:opacity-90"
        >
          ← Back to Dashboard
        </button>
      </div>

      {myCourses.length === 0 ? (
        <div className="bg-white rounded-xl shadow p-8 text-center text-gray-500 text-lg">
          You have not enrolled in any course yet.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {myCourses.map((course) => (
            <div key={course.id} className="bg-white rounded-xl shadow-md p-5">
              <h2 className="text-2xl font-bold">{course.courseName}</h2>

              <p className="mt-3">
                <strong>Course Code:</strong> {course.courseCode}
              </p>

              <p>
                <strong>Department:</strong> {course.department}
              </p>

              <p>
                <strong>Semester:</strong> {course.semester}
              </p>

              <p>
                <strong>Duration:</strong> {course.duration}
              </p>

              <p>
                <strong>Teacher:</strong> {course.teacherName || "Not Assigned"}
              </p>

              <div className="mt-5">
                <span className="bg-green-500 text-white px-4 py-2 rounded-lg">
                  Enrolled
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyCourses;
