import React from "react";

const ResumeSection = ({ title, isOpen, onToggle, children }) => {
  return (
    <div style={styles.section}>
      <div style={styles.sectionHeader} onClick={onToggle}>
        <span>
          {isOpen ? "▼" : "▶"} {title}
        </span>
      </div>
      {isOpen && <div style={styles.sectionBody}>{children}</div>}
    </div>
  );
};

export default ResumeSection;

const styles = {
  sectionHeader: {
    background: "#f5f5f5",
    padding: "8px 10px",
    cursor: "pointer",
    fontWeight: "600",
    borderBottom: "1px solid #e0e0e0",
    userSelect: "none",
  },
  sectionBody: {
    padding: "10px 12px",
    background: "#fff",
  },
};
