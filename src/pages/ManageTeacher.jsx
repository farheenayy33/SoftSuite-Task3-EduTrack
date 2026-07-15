import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import TeacherForm from "../components/TeacherForm";

const ManageTeachers = () => {
  const navigate = useNavigate();

  const emptyTeacher = {
    TeacherName: "",
    TeacherID: "",
    email: "",
    department: "",
    qualification: "",
    experience: "",
    assignedCourses: "",
    assignedStudents: "",
  };

  const [teachers, setTeachers] = useState(
    JSON.parse(localStorage.getItem("TeacherData")) || [],
  );

  const [teacherData, setTeacherData] = useState(emptyTeacher);
  const [showModal, setShowModal] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem("TeacherData", JSON.stringify(teachers));
  }, [teachers]);

  const handleSave = (e) => {
    e.preventDefault();

    if (editingIndex !== null) {
      const temp = [...teachers];
      temp[editingIndex] = teacherData;
      setTeachers(temp);
    } else {
      setTeachers([...teachers, teacherData]);
    }

    setTeacherData(emptyTeacher);
    setEditingIndex(null);
    setShowModal(false);
  };

  const handleEdit = (index) => {
    setTeacherData(teachers[index]);
    setEditingIndex(index);
    setShowModal(true);
  };

  const handleDelete = (index) => {
    setTeachers(teachers.filter((_, i) => i !== index));
  };

  const filtered = teachers.filter(
    (t) =>
      t.TeacherName.toLowerCase().includes(search.toLowerCase()) ||
      t.email.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Teacher Management</h1>

          <p className="text-gray-500">Add, edit and delete teachers.</p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => navigate("/admin-dashboard")}
            className="bg-gray-600 text-white px-5 py-2 rounded-lg hover:bg-gray-700"
          >
            ← Back
          </button>

          <button
            onClick={() => {
              setTeacherData(emptyTeacher);
              setEditingIndex(null);
              setShowModal(true);
            }}
            className="bg-gradient-to-r from-sky-500 to-indigo-500 text-white px-5 py-2 rounded-lg"
          >
             Add Teacher
          </button>
        </div>
      </div>

      {showModal && (
        <TeacherForm
          teacherData={teacherData}
          setTeacherData={setTeacherData}
          handleSubmit={handleSave}
          editIndex={editingIndex}
          setShowModal={setShowModal}
        />
      )}

      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex justify-between mb-5">
          <h2 className="text-xl font-semibold">All Teachers</h2>

          <input
            className="border rounded-lg px-3 py-2"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <table className="w-full text-center">
          <thead className="bg-sky-500 text-white">
            <tr>
              <th className="p-3">Name</th>
              <th>ID</th>
              <th>Email</th>
              <th>Courses</th>
              <th>Students</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((teacher, index) => (
              <tr key={index} className="border-b">
                <td className="p-3">{teacher.TeacherName}</td>

                <td>{teacher.TeacherID}</td>

                <td>{teacher.email}</td>

                <td>{teacher.assignedCourses || 0}</td>

                <td>{teacher.assignedStudents || 0}</td>

                <td className="space-x-2">
                  <button
                    onClick={() => handleEdit(index)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(index)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageTeachers;
