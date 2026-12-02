"use client";

import { useState } from "react";

type Role = "User" | "Host";

export default function Toggle() {
  const [role, setRole] = useState<Role>("User");

  return (
    <div className="flex items-center rounded-full border border-[#45413E] bg-transparent p-0.5">
      {(["User", "Host"] as const).map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => setRole(item)}
          aria-pressed={role === item}
          className={`cursor-pointer rounded-full px-3 py-1 text-sm font-medium transition-colors duration-200 ${
            role === item
              ? "bg-white text-[#171310]"
              : "bg-transparent text-[#BDBBB9] hover:text-white"
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
