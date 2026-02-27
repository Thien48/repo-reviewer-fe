"use client";

import { useState } from "react";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";

export default function PasswordInput() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <>
      <input
        className="w-full bg-slate-900 border border-slate-800 text-slate-100 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all placeholder:text-slate-600 pr-12"
        id="password"
        name="password"
        placeholder="••••••••"
        required={true}
        type={showPassword ? "text" : "password"}
      />
      <button
        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
        onClick={() => setShowPassword((prev) => !prev)}
        type="button"
        tabIndex={-1}
      >
        {showPassword ? (
          <VisibilityOffIcon className="text-[20px]" />
        ) : (
          <VisibilityIcon className="text-[20px]" />
        )}
      </button>
    </>
  );
}
