import { useEffect, useState } from "react";
import Sidebar from "../../components/layout/Sidebar";
import Topbar from "../../components/layout/Topbar";
import JobCard from "../../components/job/JobCard";

export default function CandidateSaved() {
  const [jobs, setJobs] = useState([]);

  const loadSaved = () => {
    setJobs(JSON.parse(localStorage.getItem("saved_jobs") || "[]"));
  };

  useEffect(() => {
    loadSaved();
  }, []);

  const removeSaved = (job) => {
    const next = jobs.filter((item) => item.id !== job.id);
    localStorage.setItem("saved_jobs", JSON.stringify(next));
    setJobs(next);
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar role="candidate" activeLabel="Việc đã lưu" />
      <div className="main-content">
        <Topbar title="Việc làm đã lưu" />
        <div className="content">
          <div className="section-card">
            {jobs.length === 0 ? (
              <div style={{ textAlign: "center", padding: "2rem", color: "var(--gray-400)" }}>
                Bạn chưa lưu công việc nào.
              </div>
            ) : (
              jobs.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  saved={true}
                  onSave={removeSaved}
                />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
