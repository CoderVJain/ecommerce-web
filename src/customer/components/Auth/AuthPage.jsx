import React, { useEffect, useState } from "react";
import { FaFacebookF, FaGoogle } from "react-icons/fa";
import { TextField } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { getUser, login, registerUser } from "../../../State/Auth/authSlice";
import { useNavigate } from "react-router-dom";

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { jwt, error } = useSelector((store) => store.auth);

  useEffect(() => {
    if (jwt) {
      
      dispatch(getUser(jwt));
    }
  }, [jwt]);

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const userData = {
      firstName: data.get("firstName"),
      lastName: data.get("lastName"),
      email: data.get("email"),
      password: data.get("password"),
    };
    try {
      dispatch(registerUser(userData));
      setIsLogin(true);
    } catch (error) {
      console.error("register failed", error);
    }
    
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const userData = {
      email: data.get("email"),
      password: data.get("password"),
    };
    try {
      await dispatch(login(userData)); 
      navigate("/");
    } catch (error) {
      console.error("Login failed:", error); 
    }
  };

  const formTitle = isLogin ? "Login" : "Create an Account";
  const buttonText = isLogin ? "Sign In" : "Sign Up";
  const switchText = isLogin
    ? "Don’t have an account?"
    : "Already have an account?";
  const switchLinkText = isLogin ? "Sign Up" : "Sign In";

  return (
    <div className="flex min-h-screen bg-gray-100 items-center justify-center p-4">
      <div className="relative flex w-full max-w-5xl overflow-hidden rounded-xl bg-white shadow-xl lg:flex-row flex-col-reverse">
        {/* Image side */}
        <div
          className="lg:w-1/2 w-full bg-cover bg-center hidden lg:block"
          style={{
            backgroundImage:
              'url("https://images.unsplash.com/photo-1556740738-b64811ae8b2a?q=80&w=2942&auto=format&fit=crop")',
          }}
        >
          <div className="h-full w-full bg-blue-900 bg-opacity-40 flex items-center justify-center p-8">
            <div className="text-center text-white">
              <h2 className="text-3xl font-bold mb-4">Welcome to Our Store</h2>
              <p className="text-lg">
                Explore a world of amazing products tailored just for you.
              </p>
            </div>
          </div>
        </div>

        {/* Form side */}
        <div className="lg:w-1/2 w-full p-8 lg:p-12 flex flex-col justify-center">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              {formTitle}
            </h1>
            <p className="text-gray-500 text-sm mb-6">
              Welcome back! Please enter your details.
            </p>
          </div>

          {/* Social login buttons */}
          <div className="flex justify-center gap-4 mb-6">
            <button className="flex items-center justify-center p-3 rounded-full text-white bg-blue-600 hover:bg-blue-700 transition">
              <FaGoogle />
            </button>
            <button className="flex items-center justify-center p-3 rounded-full text-white bg-gray-800 hover:bg-gray-900 transition">
              <FaFacebookF />
            </button>
          </div>
          <div className="text-center text-gray-400 my-4">
            <span className="relative inline-block px-3">
              <span className="absolute left-0 top-1/2 h-px w-full bg-gray-300 transform -translate-y-1/2"></span>
              <span className="relative bg-white text-sm">Or use Email</span>
            </span>
          </div>

          {/* Login/Register Form */}
          <form
            onSubmit={isLogin ? handleLoginSubmit : handleRegisterSubmit}
            className="space-y-4"
          >
            {!isLogin && (
              <div className="flex flex-col md:flex-row gap-4">
                <TextField
                  fullWidth
                  required
                  label="First Name"
                  name="firstName"
                  autoComplete="off"
                />
                <TextField
                  fullWidth
                  required
                  label="Last Name"
                  name="lastName"
                  autoComplete="new-password"
                />
              </div>
            )}
            <TextField
              fullWidth
              required
              label="Email Address"
              name="email"
              type="email"
              variant="outlined"
              autoComplete="off"
            />
            <TextField
              fullWidth
              required
              label="Password"
              name="password"
              type="password"
              variant="outlined"
              autoComplete="new-password"
              sx={{ mt: 2 }}
            />

            {/* ✅ Error message here */}
            {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition mt-4"
            >
              {buttonText}
            </button>
          </form>

          {/* Switch between forms */}
          <div className="text-center mt-6">
            <p className="text-sm text-gray-500">
              {switchText}{" "}
              <button
                type="button"
                onClick={() => setIsLogin(!isLogin)}
                className="text-blue-600 font-semibold hover:underline"
              >
                {switchLinkText}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
