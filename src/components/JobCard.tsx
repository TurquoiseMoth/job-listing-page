// JobCard.tsx
import React, { useState } from "react";

type JobProps = {
  id: number;
  title: string;
  company: string;
  location: string;
  salary: string;
};

const JobCard: React.FC<JobProps> = ({ title, company, location, salary }) => {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "16px",
        marginBottom: "12px",
      }}
    >
      <h3>{title}</h3>
      <p>
        <strong>Company:</strong> {company}
      </p>
      <button onClick={() => setShowDetails(!showDetails)}>
        {showDetails ? "Hide Details" : "Show Details"}
      </button>

      {showDetails && (
        <div style={{ marginTop: "10px" }}>
          <p>
            <strong>Location:</strong> {location}
          </p>
          <p>
            <strong>Salary:</strong> {salary}
          </p>
        </div>
      )}
    </div>
  );
};

export default JobCard;
