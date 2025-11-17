import React, { useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import {
  oneDark,
  oneLight,
} from "react-syntax-highlighter/dist/esm/styles/prism";

const SyntaxHighLighter = ({
  codeString = "",
  language = "javascript",
  output = null, // 👈 optional simulated console output
}) => {
  const [copied, setCopied] = useState(false);
  const [isDark, setIsDark] = useState(true);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeString);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <div
      style={{
        ...styles.container,
        backgroundColor: isDark ? "#2d2d2d" : "#f5f5f5",
        color: isDark ? "#fff" : "#000",
      }}
    >
      {/* Header */}
      <div
        style={{
          ...styles.header,
          background: isDark ? "#2d2d2d" : "#e6e6e6",
          color: isDark ? "#fff" : "#000",
        }}
      >
        <span style={styles.language}>{language.toUpperCase()}</span>
        <div style={{ display: "flex", gap: "6px" }}>
          <button
            onClick={handleCopy}
            style={{
              ...styles.button,
              borderColor: isDark ? "#666" : "#bbb",
              color: isDark ? "#fff" : "#000",
            }}
          >
            {copied ? "✅ Copied!" : "📋 Copy"}
          </button>

          <button
            onClick={() => setIsDark((prev) => !prev)}
            style={{
              ...styles.button,
              borderColor: isDark ? "#666" : "#bbb",
              color: isDark ? "#fff" : "#000",
            }}
          >
            {isDark ? "🌞 Light" : "🌙 Dark"}
          </button>
        </div>
      </div>

      {/* Code */}
      {codeString && (
        <>
          <SyntaxHighlighter
            language={language}
            style={isDark ? oneDark : oneLight}
            showLineNumbers
            wrapLines
          >
            {codeString.trim()}
          </SyntaxHighlighter>
        </>
      )}

      {/* Optional Output */}
      {output && (
        <div
          style={{
            background: isDark ? "#1e1e1e" : "#fafafa",
            color: isDark ? "#00ff88" : "#333",
            fontFamily: "monospace",
            padding: "10px",
            borderTop: "1px solid #555",
          }}
        >
          <strong>Console Output:</strong>
          <pre style={{ margin: 0 }}>{output}</pre>
        </div>
      )}
    </div>
  );
};

export default SyntaxHighLighter;

const styles = {
  container: {
    position: "relative",
    borderRadius: 8,
    overflow: "hidden",
    fontFamily: "monospace",
    marginTop: 10,
    transition: "all 0.3s ease",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "6px 12px",
    fontSize: 13,
  },
  language: {
    opacity: 0.8,
    letterSpacing: "0.5px",
  },
  button: {
    background: "transparent",
    border: "1px solid #666",
    padding: "2px 8px",
    borderRadius: 4,
    cursor: "pointer",
    fontSize: 12,
    transition: "all 0.2s ease",
  },
};
