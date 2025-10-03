import React, { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

import Cookies from "js-cookie";

import users from "../data/users.json";

const LoginPage = () => {
  const navigate = useNavigate();

  const [data, setData] = useState({ email: "", password: "" });

  const handleSubmit = async (e) => {
    try {
      e.preventDefault();

      const { email, password } = data;

      if (!email || !password) throw new Error("Empty fields are not allowed");

      const isValidEmail = users.some((user) => user.email == email);
      if (!isValidEmail) throw new Error("Invalid Email or Password");

      const isValidPassword = users.some((user) => user.password == password);
      if (!isValidPassword) throw new Error("Invalid Email or Password");

      // since email and password is valid now set a cookie and send them to dashboard

      Cookies.set("auth", "valid", new Date(new Date().getTime() + 10 * 60 * 1000));

      navigate("/dashboard");
    } catch (error) {
      toast.error(error.message || "Something went wrong");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-100">
      <div className="card w-full max-w-md shadow-xl bg-base-200 p-8">
        <h2 className="text-3xl font-bold text-center mb-6">Staff Login</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="form-control">
            <label className="label">
              <span className="label-text">Email</span>
            </label>
            <input
              type="text"
              placeholder="staff@example.com"
              value={data.email}
              onChange={(e) => setData((p) => ({ ...p, email: e.target.value }))}
              className="input input-bordered w-full"
            />
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text">Password</span>
            </label>
            <input
              type="password"
              placeholder="********"
              value={data.password}
              onChange={(e) => setData((p) => ({ ...p, password: e.target.value }))}
              className="input input-bordered w-full"
            />
          </div>

          <button type="submit" className="btn btn-primary mt-4">
            Login
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-4">Contact Owner incase you dont have credentials</p>
      </div>
    </div>
  );
};

export default LoginPage;
