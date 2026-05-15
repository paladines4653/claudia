import type { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}

export function Input({
  hasError = false,
  className = "",
  ...props
}: InputProps) {
  return (
    <input
      className={`w-full rounded-md border px-3 py-2 text-gray-900 placeholder-gray-400
        transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
        disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500
        ${hasError ? "border-red-500 focus:ring-red-500" : "border-gray-300"}
        ${className}`}
      {...props}
    />
  );
}
