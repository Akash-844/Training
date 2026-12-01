"use client";

import { useState, useEffect, useRef } from "react";
import { Sun, Moon, Monitor, Check } from "lucide-react";
import { useTheme } from "@/providers/ThemeProvider";

// Available theme options
const themes = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor }
] as const;

export default function ThemeToggle() {
  // Manage dropdown visibility
  const [open, setOpen] = useState(false);

  // Access global theme state
  const { theme, setTheme } = useTheme();

  // Reference the dropdown container
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Select the icon based on the current theme
  const ActiveIcon =
    theme === "dark" ? Moon : theme === "system" ? Monitor : Sun;

  // Close dropdown on outside click or Escape key
  useEffect(() => {
    if (!open) return;

    const handleOutsideClick = (event: PointerEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    // Register event listeners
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
      {/* Theme toggle button */}
      <button
        ref={triggerRef}
        type="button"
        aria-label="Change theme"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="cursor-pointer rounded-lg p-2 text-foreground transition-colors hover:bg-surface"
      >
        <ActiveIcon size={20} />
      </button>

      {/* Theme dropdown */}
      {open && (
        <div className="absolute right-0 top-full z-50 mt-2 w-36 rounded-xl border border-border bg-background p-1 shadow-lg">
          {themes.map(({ value, label, icon: Icon }) => (
            <button
              key={value}
              type="button"
              aria-pressed={theme === value}
              onClick={() => {
                setTheme(value);
                setOpen(false);
                triggerRef.current?.focus();
              }}
              className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm text-foreground hover:bg-surface"
            >
              <Icon size={16} />

              <span>{label}</span>

              {/* Indicate the selected theme */}
              {theme === value && <Check size={16} className="ml-auto" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
