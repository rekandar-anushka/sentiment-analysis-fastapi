import React from "react";
import { Link } from "react-router-dom";
import { FaTwitter, FaBolt, FaChartLine } from "react-icons/fa";
import { motion } from "framer-motion";

const Home = () => {
  return (
    <div className="container text-center">
      {/* Page Heading */}
      <motion.h1
        className="display-4 fw-bold mb-3"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <FaTwitter className="me-2 text-primary" />
        Twitter Sentiment Analyzer
      </motion.h1>

      <motion.p
        className="lead mb-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        Analyze tweets instantly. Positive, negative, or neutral — get results fast!
      </motion.p>

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mb-5"
      >
        <Link to="/analyze-single" className="btn btn-primary btn-lg shadow-sm">
          <FaBolt className="me-2" /> Analyze a Tweet
        </Link>
      </motion.div>

      {/* Cards */}
      <div className="d-flex justify-content-center flex-wrap gap-4">
        <motion.div
          className="card p-4 text-center"
          style={{ width: "250px" }}
          whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(0,0,0,0.15)" }}
        >
          <FaChartLine size={40} className="mb-3 text-primary" />
          <h5 className="fw-bold">Real-time Analytics</h5>
          <p>Get instant sentiment analysis of tweets with clear results.</p>
        </motion.div>

        <motion.div
          className="card p-4 text-center"
          style={{ width: "250px" }}
          whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(0,0,0,0.15)" }}
        >
          <FaTwitter size={40} className="mb-3 text-info" />
          <h5 className="fw-bold">Twitter Integration</h5>
          <p>Paste any tweet and discover its sentiment in seconds.</p>
        </motion.div>

        <motion.div
          className="card p-4 text-center"
          style={{ width: "250px" }}
          whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(0,0,0,0.15)" }}
        >
          <FaBolt size={40} className="mb-3 text-warning" />
          <h5 className="fw-bold">Fast & Accurate</h5>
          <p>Powered by a trained machine learning model for precise results.</p>
        </motion.div>
      </div>
    </div>
  );
};

export default Home;
