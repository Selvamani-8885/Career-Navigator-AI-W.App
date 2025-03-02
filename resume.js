import React, { useState } from "react";
import axios from "axios";

const Resume = () => {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState("");

  const uploadResume = async () => {
    const formData = new FormData();
    formData.append("resume", file);
    const res = await axios.post("http://127.0.0.1:5003/analyze-resume", formData);
    setResult(res.data);
  };

  return (
    <div className="resume-container">
      <h2>📄 Upload Your Resume</h2>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={uploadResume}>Analyze</button>
      <p>Matched Skills: {result.matched_skills?.join(", ")}</p>
    </div>
  );
};

export default Resume;