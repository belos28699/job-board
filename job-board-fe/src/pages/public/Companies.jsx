import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import { companyApi } from "../../api/company";

export default function Companies() {
  const [companies, setCompanies] = useState([]);

  useEffect(() => {
    companyApi.list().then((res) => setCompanies(res.data.data || []));
  }, []);

  return (
    <>
      <Navbar />
      <div className="container py-5">
        <h2 style={{ color: "var(--navy)", marginBottom: "1rem" }}>
          Danh sách công ty
        </h2>
        <div className="row g-3">
          {companies.map((c) => (
            <div key={c.id} className="col-md-6 col-lg-4">
              <div className="section-card h-100">
                <h5>{c.name}</h5>
                <p style={{ color: "var(--gray-400)", minHeight: 48 }}>
                  {c.location || "Chưa cập nhật địa điểm"}
                </p>
                <Link to={`/companies/${c.id}`} style={{ color: "var(--navy)" }}>
                  Xem chi tiết
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
}
