import React from "react";

export default function SearchAndFilter({
  query,
  setQuery,
  tags,
  setSelectedTag,
}) {
  return (
    <div
      style={{
        display: "flex",
        gap: 8,
        marginBottom: 12,
        alignItems: "center",
      }}
    >
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search..."
        style={{ flex: 1 }}
      />
      <select onChange={(e) => setSelectedTag(e.target.value)} defaultValue="">
        <option value="">All tags</option>
        {tags.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>
    </div>
  );
}
