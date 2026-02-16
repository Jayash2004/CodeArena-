import { useState } from "react";
import { Link } from "react-router-dom";
import problems from "../data/problemsData";
import "./problems.css";

function Problems() {
  const [filterDifficulty, setFilterDifficulty] = useState("All");
  const [filterTag, setFilterTag] = useState("All");

  const filteredProblems = problems.filter((p) => {
    return (
      (filterDifficulty === "All" || p.difficulty === filterDifficulty) &&
      (filterTag === "All" || p.tag === filterTag)
    );
  });

  return (
    <div className="problems-page">
      <h2>Coding Problems</h2>

      {/* Filters */}
      <div className="filters">
        <select
          value={filterDifficulty}
          onChange={(e) => setFilterDifficulty(e.target.value)}
        >
          <option value="All">All Difficulty</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>

        <select
          value={filterTag}
          onChange={(e) => setFilterTag(e.target.value)}
        >
          <option value="All">All Tags</option>
          <option value="Array">Array</option>
          <option value="String">String</option>
          <option value="DSA">DSA</option>
          <option value="Math">Math</option>
          <option value="DP">DP</option>
          <option value="Stack">Stack</option>
        </select>
      </div>

      {/* ✅ YAHAN ACTUAL CHANGE HUA HAI */}
      <div className="problems-container">
        {filteredProblems.map((problem) => (
          <div className="problem-card" key={problem.id}>
            <h3>{problem.title}</h3>

            <span
              className={`difficulty ${problem.difficulty.toLowerCase()}`}
            >
              {problem.difficulty}
            </span>

            <p className="tag">{problem.tag}</p>

            <Link
              to={`/problem/${problem.id}`}
              className="solve-btn"
            >
              Solve →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Problems;
