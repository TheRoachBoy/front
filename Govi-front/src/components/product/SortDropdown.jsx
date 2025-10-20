import React from "react";

const SortDropdown = ({ options, selected, onChange }) => (
  <div className="relative inline-block w-full sm:w-64">
    <label htmlFor="sort-select" className="block font-semibold text-gray-700 mb-2 text-sm uppercase tracking-wider">
      Sort Products
    </label>
    <div className="relative">
      <select
        id="sort-select"
        value={selected}
        onChange={e => onChange(e.target.value)}
        className="w-full appearance-none bg-white/90 backdrop-blur-sm border-2 border-gray-200 rounded-xl px-4 py-3 pr-10 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 transition-all duration-300 shadow-sm hover:shadow-md font-medium text-gray-700 cursor-pointer"
      >
        {options.map(option => (
          <option key={option.value} value={option.value} className="py-2">
            {option.label}
          </option>
        ))}
      </select>
      
      {/* Custom dropdown arrow */}
      <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  </div>
);

export default SortDropdown;