"use client";

import { useState } from "react";

type Role = "User" | "Host";

export default function Toggle() {
  const [role, setRole] = useState<Role>("User");

  return (
    <div className="flex items-center rounded-full bg-gray-200 p-1">
      {(["User", "Host"] as const).map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => setRole(item)}
          aria-pressed={role === item}
          className={`cursor-pointer rounded-full px-5 py-2 text-sm font-medium transition-all duration-200 ${
            role === item
              ? "bg-white text-black shadow-sm"
              : "text-gray-500 hover:text-black"
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
