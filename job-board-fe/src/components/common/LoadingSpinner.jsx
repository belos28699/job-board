// src/components/common/LoadingSpinner.jsx
export default function LoadingSpinner({ text = "Đang tải..." }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "4rem 0",
        color: "var(--gray-400)",
      }}
    >
      <div
        style={{
          width: 40,
          height: 40,
          border: "3px solid var(--gray-100)",
          borderTopColor: "var(--navy)",
          borderRadius: "50%",
          animation: "spin 0.8s linear infinite",
          marginBottom: "1rem",
        }}
      ></div>
      <span style={{ fontSize: "0.88rem" }}>{text}</span>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
