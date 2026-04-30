import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import { companyApi } from "../../api/company";

export default function CompanyDetail() {
  const { id } = useParams();
  const [company, setCompany] = useState(null);

  useEffect(() => {
    companyApi.detail(id).then((res) => setCompany(res.data.data));
  }, [id]);

  return (
    <>
      <Navbar />
      <div className="container py-5">
        {!company ? (
          "Đang tải..."
        ) : (
          <div className="section-card">
            <h2 style={{ color: "var(--navy)" }}>{company.name}</h2>
            <p>
              <strong>Địa điểm:</strong> {company.location || "-"}
            </p>
            <p>
              <strong>Website:</strong> {company.website || "-"}
            </p>
            <p>{company.description || "Chưa có mô tả."}</p>
            <h6 className="mt-4">Việc làm đang mở</h6>
            <ul>
              {(company.jobs || []).map((job) => (
                <li key={job.id}>
                  <Link to={`/jobs/${job.id}`}>{job.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}
