// src/pages/public/Jobs.jsx
import { useEffect, useState } from "react";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import JobCard from "../../components/job/JobCard";
import JobFilter from "../../components/job/JobFilter";
import JobSearch from "../../components/job/JobSearch";
import Pagination from "../../components/common/Pagination";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import { useJobs } from "../../hooks/useJobs";
import { Link } from "react-router-dom";

export default function Jobs() {
  const [saved, setSaved] = useState({});
  const {
    jobs,
    loading,
    total,
    currentPage,
    lastPage,
    fetchJobs,
    filters,
    setFilters,
    resetFilters,
  } = useJobs();

  const handleSearch = (params) => {
    setFilters(params);
    fetchJobs({ ...filters, ...params, page: 1 });
  };

  const handleApplyFilter = (f) => {
    setFilters(f);
    fetchJobs({ ...f, page: 1 });
  };

  const handleReset = () => {
    resetFilters();
    fetchJobs({ page: 1 });
  };

  const handlePage = (page) => fetchJobs({ ...filters, page });

  useEffect(() => {
    const items = JSON.parse(localStorage.getItem("saved_jobs") || "[]");
    setSaved(Object.fromEntries(items.map((job) => [job.id, true])));
  }, []);

  const toggleSave = (job) => {
    const items = JSON.parse(localStorage.getItem("saved_jobs") || "[]");
    const exists = items.some((item) => item.id === job.id);
    const next = exists
      ? items.filter((item) => item.id !== job.id)
      : [{ ...job, saved_at: new Date().toISOString() }, ...items];
    localStorage.setItem("saved_jobs", JSON.stringify(next));
    setSaved(Object.fromEntries(next.map((item) => [item.id, true])));
  };

  const activeFilters = Object.entries(filters).filter(([, v]) => v);

  return (
    <>
      <Navbar />

      <div style={{ background: "var(--navy)", padding: "3rem 0 2.5rem" }}>
        <div className="container">
          <h1
            style={{
              color: "var(--white)",
              fontSize: "2rem",
              marginBottom: "0.3rem",
            }}
          >
            Việc làm IT
          </h1>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.9rem" }}>
            <Link
              to="/"
              style={{ color: "rgba(255,255,255,0.4)", textDecoration: "none" }}
            >
              Trang chủ
            </Link>
            <span style={{ color: "rgba(255,255,255,0.3)" }}> › </span>Việc làm
          </p>
          <JobSearch onSearch={handleSearch} />
        </div>
      </div>

      <div className="container py-4">
        <div className="row g-4">
          <div className="col-lg-3 d-none d-lg-block">
            <JobFilter
              filters={filters}
              onApply={handleApplyFilter}
              onReset={handleReset}
            />
          </div>

          <div className="col-lg-9">
            {/* Active filters */}
            {activeFilters.length > 0 && (
              <div className="active-filters mb-3">
                {activeFilters.map(([key, val]) => (
                  <span key={key} className="filter-tag">
                    {val}
                    <button
                      style={{
                        background: "none",
                        border: "none",
                        color: "rgba(255,255,255,0.6)",
                        cursor: "pointer",
                        marginLeft: 4,
                      }}
                      onClick={() => {
                        setFilters({ [key]: "" });
                        fetchJobs({ ...filters, [key]: "", page: 1 });
                      }}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}

            <div className="results-header">
              <div className="results-count">
                Tìm thấy <strong>{total}</strong> việc làm phù hợp
              </div>
              <select
                className="sort-select"
                onChange={(e) =>
                  fetchJobs({ ...filters, sort: e.target.value, page: 1 })
                }
              >
                <option value="latest">Mới nhất</option>
                <option value="salary_desc">Lương cao nhất</option>
              </select>
            </div>

            {loading ? (
              <LoadingSpinner />
            ) : jobs.length === 0 ? (
              <div
                style={{
                  textAlign: "center",
                  padding: "4rem 0",
                  color: "var(--gray-400)",
                }}
              >
                <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🔍</div>
                <p>Không tìm thấy việc làm phù hợp. Hãy thử thay đổi bộ lọc.</p>
              </div>
            ) : (
              jobs.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  saved={saved[job.id]}
                  onSave={toggleSave}
                />
              ))
            )}

            <Pagination
              currentPage={currentPage}
              lastPage={lastPage}
              onPageChange={handlePage}
            />
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
