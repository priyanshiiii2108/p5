import React, { useState } from "react";

function PasswordInput() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl">
      <h2 className="mb-2 text-center text-3xl font-bold text-gray-800">
        Password Input
      </h2>

      <p className="mb-8 text-center text-gray-500">
        Toggle password visibility
      </p>

      <label
        htmlFor="password"
        className="mb-2 block text-sm font-semibold text-gray-700"
      >
        Password
      </label>

      <div className="relative">
        <input
          id="password"
          type={showPassword ? "text" : "password"}
          placeholder="Enter your password"
          className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-20 text-gray-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        />

        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md px-2 py-1 text-sm font-semibold text-blue-600 hover:bg-blue-50 hover:text-blue-800"
        >
          {showPassword ? "Hide" : "Show"}
        </button>
      </div>

      <p className="mt-4 text-sm text-gray-500">
        Password is currently{" "}
        <span className="font-semibold text-gray-700">
          {showPassword ? "visible" : "hidden"}
        </span>
      </p>
    </div>
  );
}

export default PasswordInput;