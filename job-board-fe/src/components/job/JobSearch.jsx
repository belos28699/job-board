// src/components/job/JobSearch.jsx
import { useState } from "react";
import { IC } from "../../constants/icons";

export default function JobSearch({ onSearch }) {
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");

  const handle = () => onSearch?.({ search: keyword, location });

  return (
    <div
      style={{
        background: "var(--white)",
        borderRadius: 12,
        padding: "0.4rem",
        display: "flex",
        gap: "0.4rem",
        boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
        marginTop: "1.5rem",
      }}
    >
      <span
        style={{
          color: "var(--gray-400)",
          padding: "0 1rem",
          display: "flex",
          alignItems: "center",
        }}
      >
        <i className={IC.search}></i>
      </span>
      <input
        type="text"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handle()}
        style={{ border: "none", fontSize: "0.9rem", flex: 1, outline: "none" }}
        placeholder="Tên công việc, kỹ năng, công ty..."
      />
      <div
        style={{ width: 1, background: "var(--gray-100)", margin: "0.4rem 0" }}
      ></div>
      <span
        style={{
          color: "var(--gray-400)",
          padding: "0 0.5rem",
          display: "flex",
          alignItems: "center",
        }}
      >
        <i className={IC.geoAlt}></i>
      </span>
      <input
        type="text"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handle()}
        style={{ border: "none", fontSize: "0.9rem", flex: 1, outline: "none" }}
        placeholder="Địa điểm làm việc"
      />
      <button
        onClick={handle}
        style={{
          background: "var(--navy)",
          color: "var(--white)",
          border: "none",
          borderRadius: 8,
          padding: "0.6rem 1.5rem",
          fontWeight: 600,
          fontSize: "0.9rem",
          cursor: "pointer",
        }}
      >
        Tìm kiếm
      </button>
    </div>
  );
}
