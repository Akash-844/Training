"use client";

import { useState, useEffect, useRef } from "react";
import { ChevronDown, Check } from "lucide-react";
import { useTheme } from "@/providers/ThemeProvider";

// Available theme options
const themes = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" }
] as const;

export default function ThemeToggle() {
  // Manage dropdown visibility
  const [open, setOpen] = useState(false);

  // Access global theme state
  const { theme, setTheme } = useTheme();

  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Get the selected theme label
  const activeTheme = themes.find((item) => item.value === theme);

  // Close dropdown on outside click or Escape key
  useEffect(() => {
    if (!open) return;

    function handleOutsideClick(event: PointerEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    // Clean up event listeners
    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  return (
    <div ref={dropdownRef} className="relative">
      {/* Theme selector button */}
      <button
        ref={triggerRef}
        type="button"
        aria-label="Change theme"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-26 cursor-pointer items-center justify-between rounded-xl border border-[#45413E] bg-transparent px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-white/5 "
      >
        <span>{activeTheme?.label}</span>

        <ChevronDown
          size={16}
          className={`transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Theme dropdown */}
      {open && (
        <div className="absolute right-0 top-full z-50 mt-2 w-32 rounded-md border border-[#45413E] bg-[#171310] p-1 shadow-lg">
          {themes.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              aria-pressed={theme === value}
              onClick={() => {
                setTheme(value);
                setOpen(false);
                triggerRef.current?.focus();
              }}
              className={`flex w-full cursor-pointer items-center justify-between rounded px-3 py-2 text-sm text-white transition-colors ${
                theme === value ? "bg-white/10" : "hover:bg-white/5"
              }`}
            >
              <span>{label}</span>

              {/* Indicate selected theme */}
              {theme === value && <Check size={14} />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
