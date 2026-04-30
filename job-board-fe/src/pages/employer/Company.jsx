import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Sidebar from "../../components/layout/Sidebar";
import Topbar from "../../components/layout/Topbar";
import { companyApi } from "../../api/company";

export default function EmployerCompany() {
  const [form, setForm] = useState({
    name: "",
    description: "",
    website: "",
    location: "",
  });
  const [exists, setExists] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await companyApi.show();
        setForm({
          name: res.data.data?.name || "",
          description: res.data.data?.description || "",
          website: res.data.data?.website || "",
          location: res.data.data?.location || "",
        });
        setExists(true);
      } catch {
        setExists(false);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.error("Vui lòng nhập tên công ty");
      return;
    }

    if (exists) await companyApi.update(form);
    else await companyApi.store(form);

    toast.success(exists ? "Đã cập nhật hồ sơ công ty" : "Đã tạo hồ sơ công ty");
    setExists(true);
  };

  const inputStyle = {
    border: "1.5px solid var(--gray-100)",
    borderRadius: 10,
    padding: "0.65rem 0.9rem",
    width: "100%",
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar role="employer" activeLabel="Hồ sơ công ty" />
      <div className="main-content">
        <Topbar title="Hồ sơ công ty" />
        <div className="content">
          <div className="section-card">
            {loading ? (
              "Đang tải..."
            ) : (
              <form onSubmit={onSubmit}>
                <div className="mb-3">
                  <label className="form-label">Tên công ty *</label>
                  <input
                    style={inputStyle}
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Website</label>
                  <input
                    style={inputStyle}
                    value={form.website}
                    onChange={(e) => setForm((f) => ({ ...f, website: e.target.value }))}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Địa điểm</label>
                  <input
                    style={inputStyle}
                    value={form.location}
                    onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Mô tả</label>
                  <textarea
                    rows={5}
                    style={inputStyle}
                    value={form.description}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, description: e.target.value }))
                    }
                  />
                </div>
                <button className="btn-auth" type="submit">
                  {exists ? "Cập nhật" : "Tạo hồ sơ"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
