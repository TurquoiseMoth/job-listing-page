// JobList.tsx
import React from "react";
import JobCard from "./JobCard";

const jobs = [
  { id: 1, title: "Frontend Developer", company: "Tech Corp", location: "Remote", salary: "₦400,000" },
  { id: 2, title: "Backend Engineer", company: "Dev Solutions", location: "Enugu", salary: "₦300,000" },
  { id: 3, title: "UI/UX Designer", company: "Creative Hub", location: "Lagos", salary: "₦250,000" },
  { id: 4, title: "Data Scientist", company: "Analytics Pro", location: "Abuja", salary: "₦500,000" },
  { id: 5, title: "Mobile App Developer", company: "AppWorks", location: "Remote", salary: "₦350,000" },
  { id: 6, title: "DevOps Engineer", company: "CloudOps", location: "Port Harcourt", salary: "₦450,000" },
  { id: 7, title: "Product Manager", company: "Innovate Ltd", location: "Remote", salary: "₦600,000" },
  { id: 8, title: "QA Tester", company: "Quality First", location: "Ibadan", salary: "₦200,000" },
  { id: 9, title: "Cybersecurity Analyst", company: "SecureTech", location: "Abuja", salary: "₦550,000" },
  { id: 10, title: "AI Engineer", company: "FutureAI", location: "Remote", salary: "₦700,000" },
];

const JobList: React.FC = () => {
  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", padding: "20px" }}>
      <h2>Available Jobs</h2>
      {jobs.length > 0 ? (
        jobs.map((job) => (
          <JobCard
            key={job.id}
            id={job.id}
            title={job.title}
            company={job.company}
            location={job.location}
            salary={job.salary}
          />
        ))
      ) : (
        <p>No jobs available at the moment.</p>
      )}
    </div>
  );
};

export default JobList;
