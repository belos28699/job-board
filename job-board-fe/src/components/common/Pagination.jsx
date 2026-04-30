// src/components/common/Pagination.jsx
import { IC } from "../../constants/icons";

export default function Pagination({ currentPage, lastPage, onPageChange }) {
  if (lastPage <= 1) return null;

  const pages = [];
  const range = 2;
  for (let i = 1; i <= lastPage; i++) {
    if (
      i === 1 ||
      i === lastPage ||
      (i >= currentPage - range && i <= currentPage + range)
    ) {
      pages.push(i);
    }
  }
  // Add ellipsis
  const withEllipsis = [];
  let prev = null;
  for (const p of pages) {
    if (prev && p - prev > 1) withEllipsis.push("...");
    withEllipsis.push(p);
    prev = p;
  }

  return (
    <div className="d-flex justify-content-center mt-4">
      <nav>
        <ul className="pagination gap-1">
          <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
            <button
              className="page-link"
              onClick={() => onPageChange(currentPage - 1)}
            >
              <i className={IC.arrowLeft}></i>
            </button>
          </li>
          {withEllipsis.map((p, i) =>
            p === "..." ? (
              <li key={`e${i}`} className="page-item disabled">
                <span className="page-link">...</span>
              </li>
            ) : (
              <li
                key={p}
                className={`page-item ${p === currentPage ? "active" : ""}`}
              >
                <button className="page-link" onClick={() => onPageChange(p)}>
                  {p}
                </button>
              </li>
            ),
          )}
          <li
            className={`page-item ${currentPage === lastPage ? "disabled" : ""}`}
          >
            <button
              className="page-link"
              onClick={() => onPageChange(currentPage + 1)}
            >
              <i className={IC.arrowRight}></i>
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
}
