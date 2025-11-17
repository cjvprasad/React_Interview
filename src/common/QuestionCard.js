import React, { useState } from "react";
import SyntaxHighLighter from "./SyntaxHighLighter";
import ResumeSection from "./ResumeSection";

export default function QuestionCard({
  id,
  title,
  explanation,
  codeString,
  output,
  tips,
}) {
  const [openSections, setOpenSections] = useState({
    summary: false,
    code: false,
    tips: false,
    output: false,
  });

  const toggleSection = (key) =>
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div style={styles.card}>
      {/* Title */}
      <h3 style={styles.title}>
        {id ? `${id}. ` : ""}
        {title}
      </h3>

      {/* Summary */}
      <ResumeSection
        title="📘 Basic Summary"
        isOpen={openSections.summary}
        onToggle={() => toggleSection("summary")}
      >
        <p style={styles.text}>{explanation}</p>
      </ResumeSection>

      {/* Code */}
      {codeString && (
        <ResumeSection
          title="💻 Code Snippet"
          isOpen={openSections.code}
          onToggle={() => toggleSection("code")}
        >
          <SyntaxHighLighter codeString={codeString} />
        </ResumeSection>
      )}

      {/* Output */}
      {openSections.code && (
        <ResumeSection
          title="🖥️ Console Output"
          isOpen={openSections.output}
          onToggle={() => toggleSection("output")}
        >
          <SyntaxHighLighter output={output} />
        </ResumeSection>
      )}

      {/* Tips */}
      {tips && (
        <ResumeSection
          title="🧠 Interview Tips / Pitfalls"
          isOpen={openSections.tips}
          onToggle={() => toggleSection("tips")}
        >
          <p style={styles.tips}>{tips}</p>
        </ResumeSection>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 🎨 Styles                                                                  */
/* -------------------------------------------------------------------------- */
const styles = {
  card: {
    background: "#fff",
    borderRadius: 10,
    padding: 20,
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    marginBottom: 25,
    fontFamily: "Segoe UI, sans-serif",
  },
  title: {
    color: "#007acc",
    marginBottom: 10,
  },
  text: {
    color: "#333",
    whiteSpace: "pre-line",
    margin: 0,
  },
  tips: {
    background: "#f6faff",
    padding: 10,
    borderRadius: 6,
    whiteSpace: "pre-line",
  },
  output: {
    background: "#1e1e1e",
    color: "#00ff88",
    padding: 10,
    borderRadius: 6,
    fontFamily: "monospace",
    fontSize: 13,
  },
  section: {
    border: "1px solid #e0e0e0",
    borderRadius: 6,
    marginBottom: 8,
    overflow: "hidden",
  },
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
