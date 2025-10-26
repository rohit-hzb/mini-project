"use client";
export default function SearchBar({ value, onChange }) {
  return (
    <div className="mb-6 flex justify-center">
      <input
        type="text"
        placeholder="Search by name..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full sm:w-2/3 md:w-1/2 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 shadow-sm"
      />
    </div>
  );
}
