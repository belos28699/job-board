import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";

export default function Blog() {
  return (
    <>
      <Navbar />
      <div className="container py-5">
        <h2 style={{ color: "var(--navy)" }}>Blog tuyển dụng</h2>
        <div className="section-card">
          Nội dung blog sẽ được cập nhật trong các bản phát hành tiếp theo.
        </div>
      </div>
      <Footer />
    </>
  );
}
