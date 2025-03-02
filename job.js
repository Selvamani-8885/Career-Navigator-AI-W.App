import React, { useEffect, useState } from "react";
import axios from "axios";

const Jobs = () => {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    axios.get("http://127.0.0.1:5002/trending-jobs").then((res) => setJobs(res.data.jobs));
  }, []);

  return (
    <div className="jobs-container">
      <h2>🔥 Trending AI Jobs</h2>
      <ul>{jobs.map((job, i) => <li key={i}>{job}</li>)}</ul>
    </div>
  );
};

export default Jobs;