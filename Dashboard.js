import React from "react";
import { motion } from "framer-motion";
import { Bar } from "react-chartjs-2";
import { Link } from "react-router-dom";

const data = {
  labels: ["AI Engineer", "Data Scientist", "Cloud Engineer", "Cybersecurity"],
  datasets: [
    {
      label: "Job Market Trends",
      data: [120, 100, 80, 90],
      backgroundColor: ["#64ffda", "#ff00ff", "#ff6b6b", "#00ffff"],
    },
  ],
};

const Dashboard = () => (
  <motion.div className="dashboard-container">
    <h1>📊 Career Dashboard</h1>
    <Bar data={data} />
    <Link to="/">Back Home 🏠</Link>
  </motion.div>
);

export default Dashboard;