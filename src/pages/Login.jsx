import React from 'react'
import {useState} from 'react'
import { useNavigate } from "react-router-dom";
import { validateLogin } from "../Utills/Validate";
const Login = () => {
 const [Data, setData] = useState({
       email: "",
       password: "",
     });
     const navigate = useNavigate();

     const [error, setError] = useState("");

     const showError = (msg) => {
       setError(msg);

       setTimeout(() => {
         setError("");
       }, 2000);
     };
    const handleSubmit = (e) => {
      e.preventDefault();

      const validationError = validateLogin(Data);

      if (validationError) {
        showError(validationError);
        return;
      }

      const users = JSON.parse(localStorage.getItem("UserData")) || [];
      const admins = JSON.parse(localStorage.getItem("AdminData")) || [];

      
      const foundUser = users.find(
        (user) => user.email === Data.email && user.password === Data.password,
      );

      if (foundUser) {
       
        localStorage.setItem("CurrentUser", JSON.stringify(foundUser));

        navigate("/student-dashboard");
        return;
      }

      const foundAdmin = admins.find(
        (admin) =>
          admin.email === Data.email && admin.password === Data.password,
      );

      if (foundAdmin) {
        
        localStorage.setItem("CurrentAdmin", JSON.stringify(foundAdmin));

        navigate("/admin-dashboard");
        return;
      }

      showError("Invalid Email or Password");
    };
  return (
    <>
      <div>
        <form
          onSubmit={handleSubmit}
          className="flex justify-center items-center min-h-screen bg-gray-100 "
        >
          <div className="w-full max-w-lg bg-white rounded-xl shadow-md p-6 m-4">
            <h1
              className="text-center font-bold text-2xl mb-5 
        bg-gradient-to-r from-sky-500 to-purple-500 bg-clip-text text-transparent"
            >
              Login
            </h1>

            <div className="flex flex-col gap-4">
              <div>
                <label htmlFor="mail" className="block mb-1 font-medium">
                  Enter Email
                </label>
                <input
                  required
                  type="email"
                  id="mail"
                  value={Data.email}
                  name="mail"
                  onChange={(e) =>
                    setData({
                      ...Data,
                      email: e.target.value,
                    })
                  }
                  className="w-full border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-grey-200 shdow-green-600"
                />
              </div>

              <div>
                <label htmlFor="pswd" className="block mb-1 font-medium">
                  Enter Password
                </label>
                <input
                  required
                  type="password"
                  id="pswd"
                  value={Data.password}
                  name="pswd"
                  onChange={(e) =>
                    setData({
                      ...Data,
                      password: e.target.value,
                    })
                  }
                  className="w-full border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-grey-200"
                />
              </div>
              {error && <div className="text-red-600 text-center">{error}</div>}
              <button
               
                type="submit"
                className="mt-2 bg-linear-to-l from-sky-500 to-indigo-500 text-white py-2 rounded-md hover:bg-green-600 active:scale-95 transition duration-200"
              >
                Login
              </button>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}

export default Login