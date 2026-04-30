// src/components/job/JobFilter.jsx
import { useState } from "react";
import { IC } from "../../constants/icons";
import { JOB_TYPES, LOCATIONS, FIELDS } from "../../utils/helpers";

export default function JobFilter({ filters, onApply, onReset }) {
  const [local, setLocal] = useState(filters || {});

  const toggle = (key, val) => {
    setLocal((f) => ({ ...f, [key]: f[key] === val ? "" : val }));
  };

  return (
    <div className="filter-panel">
      {/* Type */}
      <div className="filter-section">
        <span className="filter-label">Loại công việc</span>
        {JOB_TYPES.map((t) => (
          <label key={t} className="filter-item">
            <input
              type="checkbox"
              checked={local.type === t}
              onChange={() => toggle("type", t)}
              style={{ accentColor: "var(--navy)" }}
            />
            {t}
          </label>
        ))}
      </div>

      {/* Field */}
      <div className="filter-section">
        <span className="filter-label">Lĩnh vực</span>
        {FIELDS.map((f) => (
          <label key={f} className="filter-item">
            <input
              type="checkbox"
              checked={local.field === f}
              onChange={() => toggle("field", f)}
              style={{ accentColor: "var(--navy)" }}
            />
            {f}
          </label>
        ))}
      </div>

      {/* Salary */}
      <div className="filter-section">
        <span className="filter-label">Mức lương (triệu VNĐ)</span>
        <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
          <input
            type="number"
            placeholder="Từ"
            value={local.salary_min || ""}
            onChange={(e) =>
              setLocal((f) => ({ ...f, salary_min: e.target.value }))
            }
            style={{
              width: "50%",
              border: "1.5px solid var(--gray-100)",
              borderRadius: 8,
              padding: "0.4rem 0.6rem",
              fontSize: "0.82rem",
              outline: "none",
            }}
          />
          <input
            type="number"
            placeholder="Đến"
            value={local.salary_max || ""}
            onChange={(e) =>
              setLocal((f) => ({ ...f, salary_max: e.target.value }))
            }
            style={{
              width: "50%",
              border: "1.5px solid var(--gray-100)",
              borderRadius: 8,
              padding: "0.4rem 0.6rem",
              fontSize: "0.82rem",
              outline: "none",
            }}
          />
        </div>
      </div>

      {/* Location */}
      <div className="filter-section">
        <span className="filter-label">Địa điểm</span>
        {LOCATIONS.map((l) => (
          <label key={l} className="filter-item">
            <input
              type="checkbox"
              checked={local.location === l}
              onChange={() => toggle("location", l)}
              style={{ accentColor: "var(--navy)" }}
            />
            {l}
          </label>
        ))}
      </div>

      <button className="btn-filter-apply" onClick={() => onApply?.(local)}>
        <i className={`${IC.search} me-1`}></i>Áp dụng bộ lọc
      </button>
      <button
        className="btn-filter-reset"
        onClick={() => {
          setLocal({});
          onReset?.();
        }}
      >
        Xóa bộ lọc
      </button>
    </div>
  );
}
