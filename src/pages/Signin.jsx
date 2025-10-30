import React, { useState } from "react";

export default function Signin() {
  const emptyUser = {
    name: "",
    email: "",
    password: "",
  };

  const [data, setData] = useState(emptyUser);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", data);
    setData(emptyUser); // Reset form
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto mt-10 p-6 bg-white rounded-2xl shadow-md space-y-6"
    >
      {/* Name Field */}
      <div className="flex flex-col space-y-2">
        <label htmlFor="name" className="text-gray-700 font-medium">
          Enter Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="Udita Roy"
          value={data.name}
          onChange={handleChange}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
          required
        />
      </div>

      {/* Email Field */}
      <div className="flex flex-col space-y-2">
        <label htmlFor="email" className="text-gray-700 font-medium">
          Enter Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="example@gmail.com"
          value={data.email}
          onChange={handleChange}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
          required
        />
      </div>

      {/* Password Field */}
      <div className="flex flex-col space-y-2">
        <label htmlFor="password" className="text-gray-700 font-medium">
          Enter Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          placeholder="********"
          value={data.password}
          onChange={handleChange}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
          required
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition-all"
      >
        Submit
      </button>
    </form>
  );
}
