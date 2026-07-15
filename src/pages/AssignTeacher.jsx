import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const AssignTeacher = () => {
  const [courses, setCourses] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const storedCourses = JSON.parse(localStorage.getItem("Courses")) || [];

    const storedTeachers =
      JSON.parse(localStorage.getItem("TeacherData")) || [];

    setCourses(storedCourses);
    setTeachers(storedTeachers);
  }, []);

  const handleTeacherChange = (courseId, teacherId) => {
    const teacher = teachers.find(
      (t) => String(t.TeacherID) === String(teacherId),
    );

    if (!teacher) {
      alert("Teacher not found!");
      return;
    }

    const updatedCourses = courses.map((course) => {
      if (course.id === courseId) {
        return {
          ...course,
          teacherId: teacher.TeacherID,
          teacherName: teacher.TeacherName,
          status: "Assigned",
        };
      }

      return course;
    });

    setCourses(updatedCourses);

    localStorage.setItem("Courses", JSON.stringify(updatedCourses));

  
    const updatedTeachers = teachers.map((t) => {
      const totalCourses = updatedCourses.filter(
        (course) => course.teacherId === t.TeacherID,
      ).length;

      return {
        ...t,
        assignedCourses: totalCourses,
      };
    });

    setTeachers(updatedTeachers);

    localStorage.setItem("TeacherData", JSON.stringify(updatedTeachers));

    alert("Teacher Assigned Successfully!");
  };

  const filteredCourses = courses.filter((course) =>
    course.courseName.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold">Assign Teachers</h1>

            <p className="text-gray-500 mt-2">
              Assign teachers to the courses created by Admin.
            </p>
          </div>

          <button
            onClick={() => navigate("/admin-dashboard")}
            className="bg-gradient-to-r from-sky-500 to-indigo-500 text-white px-5 py-2 rounded-lg hover:opacity-90"
          >
            ← Back to Dashboard
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-xl font-semibold">Course Allocation</h2>

            <input
              type="text"
              placeholder="Search Course..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border rounded-lg px-3 py-2 w-72 outline-none focus:ring-2 focus:ring-sky-400"
            />
          </div>

          <table className="w-full">
            <thead className="bg-sky-500 text-white">
              <tr>
                <th className="p-3">Course</th>

                <th className="p-3">Code</th>

                <th className="p-3">Department</th>

                <th className="p-3">Teacher</th>

                <th className="p-3">Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredCourses.length > 0 ? (
                filteredCourses.map((course) => (
                  <tr key={course.id} className="border-b hover:bg-gray-50">
                    <td className="p-3">{course.courseName}</td>

                    <td>{course.courseCode}</td>

                    <td>{course.department}</td>

                    <td>
                      <select
                        value={course.teacherId || ""}
                        onChange={(e) =>
                          handleTeacherChange(course.id, e.target.value)
                        }
                        className="border rounded-lg p-2 w-full"
                      >
                        <option value="">Select Teacher</option>

                        {teachers.map((teacher) => (
                          <option
                            key={teacher.TeacherID}
                            value={teacher.TeacherID}
                          >
                            {teacher.TeacherName}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td className="text-center">
                      <span
                        className={`px-3 py-1 rounded-full text-white text-sm ${
                          course.status === "Assigned"
                            ? "bg-green-500"
                            : "bg-red-500"
                        }`}
                      >
                        {course.status || "Not Assigned"}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="text-center p-6 text-gray-500">
                    No Courses Found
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

export default AssignTeacher;
