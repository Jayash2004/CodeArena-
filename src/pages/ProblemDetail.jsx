import React from "react";
import { useParams } from "react-router-dom";
import problemsData from "../data/problemsData";
import "../pages/auth.css"; // same css use kar rahe hain

const ProblemDetail = () => {
  const { id } = useParams();

  const problem = problemsData.find(
    (p) => p.id === parseInt(id)
  );

  if (!problem) {
    return <h2>Problem not found</h2>;
  }

  return (
    <div className="problem-detail-container">
      
      <h1 className="problem-title">{problem.title}</h1>

      <section className="problem-section">
        <h3>Description</h3>
        <p>{problem.description}</p>
      </section>

      <section className="problem-section">
        <h3>Input Format</h3>
        <p>{problem.input}</p>
      </section>

      <section className="problem-section">
        <h3>Output Format</h3>
        <p>{problem.output}</p>
      </section>

      <section className="problem-section example-box">
        <h3>Example</h3>

        <p><strong>Input:</strong></p>
        <pre>{problem.exampleInput}</pre>

        <p><strong>Output:</strong></p>
        <pre>{problem.exampleOutput}</pre>
      </section>

    </div>
  );
};

export default ProblemDetail;
