import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/Landing-page";
import Role from "./pages/Role";
import UserSignUp from "./pages/UserSignUp";
import AdminSignUp from "./pages/AdminSignUp";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Login from './pages/Login' 
import BlogManagement from './pages/BlogManagement'
import AddBlog from './pages/AddBlog'
import Blogs from './pages/Blogs'
import BlogDetails from './pages/BlogDetails'
import TeacherSignup from "./pages/TeacherSignup";
import  TeacherDashboard from './pages/TeacherDashboard'
import ManageCourses from './pages/ManageCourses'
import ManageTeachers from "./pages/ManageTeacher";
import ManageStudents from './pages/ManageStudents'
import AvailableCourses from './pages/AvailableCourses'
import MyCourses from "./pages/MyCourses";
import AssignTeacher from "./pages/AssignTeacher";
import TeacherCourses from './pages/TeacherCourses'
import TeacherStudents from './pages/TeacherStudents'
function App() {
  
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/signup" element={<Role />} />
          <Route path="/signup/user" element={<UserSignUp />} />
          <Route path="/signup/admin" element={<AdminSignUp />} />
          <Route path="/student-dashboard" element={<UserDashboard />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/Login" element={<Login />} />
          <Route
            path="/admin-dashboard/blogs-management"
            element={<BlogManagement />}
          />
          <Route
            path="/admin-dashboard/blogs-management/add-blogs"
            element={<AddBlog />}
          />
          <Route path="/blogs" element={<Blogs />} />
          <Route
            path="/admin-dashboard/blogs-management/add-blogs/:id?"
            element={<AddBlog />}
          />
          <Route path="/blogs/:id" element={<BlogDetails />} />
          <Route path="/signup/teacher" element={<TeacherSignup />} />
          <Route path="/teacher-dashboard" element={<TeacherDashboard />} />
          <Route
            path="/admin-dashboard/manage-courses"
            element={<ManageCourses />}
          />
          <Route
            path="/admin-dashboard/manage-teachers"
            element={<ManageTeachers />}
          />
          <Route
            path="/admin-dashboard/manage-students"
            element={<ManageStudents />}
          />
          <Route
            path="/student-dashboard/available-courses"
            element={<AvailableCourses />}
          />
          <Route path="/student-dashboard/my-courses" element={<MyCourses />} />
          <Route
            path="/admin-dashboard/assign-teachers"
            element={<AssignTeacher />}
          />
          <Route path="/teacher-courses" element={<TeacherCourses />} />

          <Route path="/teacher-students" element={<TeacherStudents />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
