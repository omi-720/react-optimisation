import React, { useCallback } from "react";

export default function SearchBar({ value, onChange, placeholder = "Search..." }) {
  const handle = useCallback((e) => onChange(e.target.value), [onChange]);

  return (
    <input
      className="search"
      value={value}
      onChange={handle}
      placeholder={placeholder}
      aria-label="Search users"
    />
  );
}
