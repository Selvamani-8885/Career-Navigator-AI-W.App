import React, { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { Link } from "react-router-dom";

const App = () => {
  const [skills, setSkills] = useState("");
  const [careers, setCareers] = useState([]);

  const handlePredict = async () => {
    const res = await axios.post("http://127.0.0.1:5000/predict-career", { skills });
    setCareers(res.data.recommended_careers);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="app-container">
      <h1>🚀 AI Career Navigator</h1>
      <input
        type="text"
        placeholder="Enter skills (e.g., Python, AI, Cloud)"
        onChange={(e) => setSkills(e.target.value)}
      />
      <button onClick={handlePredict}>Get Career Suggestions</button>
      <div>
        {careers.length > 0 && <h2>Suggested Careers:</h2>}
        <ul>{careers.map((c, i) => <li key={i}>{c}</li>)}</ul>
      </div>
      <Link to="/dashboard">View Career Trends 📊</Link>
    </motion.div>
  );
};

export default App;
