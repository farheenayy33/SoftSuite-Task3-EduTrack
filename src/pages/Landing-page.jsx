import React from "react";
import EduLogo from "../assets/EduLogo.png";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import Uni2 from "../assets/Uni2.jpg";

const LandingPage = () => {
  const navigate = useNavigate();
  return (
    <>
      <div className="bg-grey-300 min-h-screen">
        <nav className="bg-linear-to-t from-sky-500 to-indigo-500 w-full flex flex-col md:flex-row justify-between items-center text-center gap-4 md:gap-20 px-4 py-3 font-semibold text-sm sm:text-base lg:text-lg text-white shadow-xl/30">
          <div className="flex justify-center items-center gap-3">
            <img
              src={EduLogo}
              alt="Logo"
              className="h-9 sm:h-10 md:h-11 w-auto rounded-full"
            />
            <h1 className="text-lg sm:text-xl">EduTrack</h1>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 md:gap-9">
            <Link to="/blogs" className="hover:text-sky-500">
              Blogs
            </Link>
            <a href="#" className="hover:text-black">
              Home
            </a>
            <a href="#" className="hover:text-black">
              About Us
            </a>
            
            <a href="#" className="hover:text-black">
              Contact
            </a>
          </div>
        </nav>

        <div className="relative w-full h-[65vh] sm:h-[75vh] md:h-[32rem]">
          <img
            src={Uni2}
            alt="Banner"
            className="w-full h-full object-cover bg-no-repeat bg-blend-darken"
          />

          <div className="absolute inset-0 flex items-center justify-center bg-black/30 px-4">
            <div className="flex justify-center items-center flex-col gap-6 sm:gap-8 md:gap-10 ">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold  text-center  bg-gradient-to-r from-sky-500 to-indigo-500 bg-clip-text text-transparent ">
                Start Your Journey With Us
              </h1>

              <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-5 text-center">
                <button
                  onClick={() => navigate("/signup")}
                  className="bg-linear-to-l from-sky-500 to-indigo-500 text-white h-11 sm:h-12 w-44 sm:w-50 rounded-3xl text-lg sm:text-xl md:text-2xl font-semibold flex items-center justify-center gap-2 hover:bg-linear-to-r from-sky-500 to-indigo-500   hover:text-black "
                >
                  <span>Sign up</span>

                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="size-5 sm:size-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                    />
                  </svg>
                </button>

                <button
                  onClick={() => navigate("/login")}
                  className="bg-linear-to-l from-sky-500 to-indigo-500 text-white h-11 sm:h-12 w-44 sm:w-50 rounded-3xl text-lg sm:text-xl md:text-2xl font-semibold flex items-center justify-center gap-2 hover:bg-linear-to-r from-sky-500 to-indigo-500 hover:text-black text-center"
                >
                  <span>Login</span>

                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="size-5 sm:size-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default LandingPage;
