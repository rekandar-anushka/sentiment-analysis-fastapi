import React from "react";
import { motion } from "framer-motion";

const Dashboard = () => {
  return (
    <motion.div
      className="container text-center pt-5"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="mb-4 fw-bold">Dashboard</h2>
      <p className="lead mb-4">
        View analytics, summaries, and insights from your sentiment analysis.
      </p>

      <div className="d-flex justify-content-center flex-wrap gap-4">
        {/* Example cards for stats */}
        <motion.div
          className="card p-4 text-center"
          style={{ width: "250px" }}
          whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(0,0,0,0.15)" }}
        >
          <h5 className="fw-bold">Total Tweets Analyzed</h5>
          <p className="display-6">1200</p>
        </motion.div>

        <motion.div
          className="card p-4 text-center"
          style={{ width: "250px" }}
          whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(0,0,0,0.15)" }}
        >
          <h5 className="fw-bold">Positive Tweets</h5>
          <p className="display-6">720</p>
        </motion.div>

        <motion.div
          className="card p-4 text-center"
          style={{ width: "250px" }}
          whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(0,0,0,0.15)" }}
        >
          <h5 className="fw-bold">Negative Tweets</h5>
          <p className="display-6">480</p>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Dashboard;
