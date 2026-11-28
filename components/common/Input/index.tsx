import type { InputHTMLAttributes, ReactNode } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  wrapperClassName?: string;
}

export default function Input({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  wrapperClassName = "",
  className = "",
  id,
  required,
  ...props
}: InputProps) {
  const inputId = id || props.name || props.type || "common-input";

  return (
    <div className={`w-full space-y-1.5 ${wrapperClassName}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-gray-700"
        >
          {label}
          {required && <span className="ml-1 text-red-500">*</span>}
        </label>
      )}

      <div
        className={`
          flex items-center gap-2 rounded-lg border
          bg-white px-3 transition-all
          focus-within:ring-2
          ${
            error
              ? "border-red-500 focus-within:ring-red-100"
              : "border-gray-300 focus-within:border-blue-500 focus-within:ring-blue-100"
          }
        `}
      >
        {leftIcon && <span className="shrink-0 text-gray-400">{leftIcon}</span>}

        <input
          id={inputId}
          required={required}
          className={`
            min-w-0 w-full bg-transparent py-3
            text-sm text-gray-800 outline-none
            placeholder:text-gray-400
            disabled:cursor-not-allowed
            disabled:bg-gray-100
            ${className}
          `}
          {...props}
        />

        {rightIcon && (
          <span className="shrink-0 text-gray-400">{rightIcon}</span>
        )}
      </div>

      {error && <p className="text-xs text-red-600">{error}</p>}

      {!error && helperText && (
        <p className="text-xs text-gray-500">{helperText}</p>
      )}
    </div>
  );
}
