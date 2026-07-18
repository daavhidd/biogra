import React from "react";
import { HiChevronUpDown } from "react-icons/hi2";

const InputSelect = ({
  options = [],
  value,
  onChange,
  defaultOptionText = "Select your preferred option",
  error,
}) => {
  return (
    <div className="relative w-full">
      <select
        className={`
          w-full appearance-none px-4 py-3 pr-10 rounded-xl text-sm bg-gray-50 border
          transition-all duration-200 outline-none cursor-pointer
          ${
            error
              ? "border-red-400 focus:border-red-400 focus:ring-2 focus:ring-red-100"
              : "border-gray-200 focus:border-[#1C2B46] focus:ring-2 focus:ring-[#1C2B46]/10"
          }
          text-gray-700
        `}
        value={value}
        onChange={onChange}
      >
      <option value="disabled">{defaultOptionText}</option>
        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
            className="text-sm text-gray-700"
          >
            {option.label}
          </option>
        ))}
      </select>

      {/* Custom chevron icon — pointer-events-none so clicks pass through */}
      <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
        <HiChevronUpDown className="text-lg" />
      </span>
    </div>
  );
};

export default InputSelect;