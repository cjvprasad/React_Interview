import React, { useEffect, useState } from "react";
import { interviewQuestions } from "../data/interviewQuestions";
import QuestionCard from "../common/QuestionCard";

export default function InterviewExplorer() {
  const [search, setSearch] = useState("");
  const [selectedQuestion, setSelectedQuestion] = useState("All");
  const [filtered, setFiltered] = useState([]);
  const [lastQuery, setLastQuery] = useState("search");

  useEffect(() => {
    // 🔹 Filter by search or selected question
    const filteredQuestions = interviewQuestions.filter((q) => {
      const matchesSearch = q.title
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesSelect =
        selectedQuestion === "All" || q.title === selectedQuestion;

      return lastQuery === "search" ? matchesSearch : matchesSelect;
    });
    setFiltered((prev) => filteredQuestions);
  }, [search, selectedQuestion]);

  // 🔹 Extract all titles for dropdown
  const allTitles = ["All", ...interviewQuestions.map((q) => q.title)];

  return (
    <div style={styles.container}>
      <h2>🧠 React + JS Interview Explorer</h2>

      {/* Search and Filter Row */}
      <div style={styles.controls}>
        <input
          placeholder="🔍 Search questions..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setLastQuery((prev) => "search");
          }}
          style={styles.search}
        />

        <select
          value={selectedQuestion}
          onChange={(e) => {
            setSelectedQuestion(e.target.value);
            setLastQuery((prev) => "select");
          }}
          style={styles.select}
        >
          {allTitles.map((title, i) => (
            <option key={i} value={title}>
              {title === "All" ? (
                <>{title} </>
              ) : (
                <>
                  {i}. <b>{title}</b>
                </>
              )}
            </option>
          ))}
        </select>
      </div>

      {/* Results */}
      <div style={styles.results}>
        {filtered.length > 0 ? (
          filtered.map((q) => <QuestionCard key={q.id} {...q} />)
        ) : (
          <p style={styles.noResults}>No matching questions found.</p>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: 20,
    maxWidth: 950,
    margin: "0 auto",
    fontFamily: "Segoe UI, sans-serif",
  },
  controls: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },
  search: {
    flex: 1,
    padding: 8,
    borderRadius: 6,
    border: "1px solid #ccc",
  },
  select: {
    flex: 1,
    padding: 8,
    borderRadius: 6,
    border: "1px solid #ccc",
    backgroundColor: "#fff",
  },
  results: {
    marginTop: 10,
  },
  noResults: {
    textAlign: "center",
    color: "#777",
    fontStyle: "italic",
  },
};
