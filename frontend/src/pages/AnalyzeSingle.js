import React from "react";
import SingleTweet from "../components/SingleTweet";
import { motion } from "framer-motion";

const AnalyzeSingle = () => {
  return (
    <motion.div
      className="container text-center pt-5"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="mb-4 fw-bold">Analyze a Single Tweet</h2>
      <p className="lead mb-4">Paste your tweet below and see the sentiment instantly.</p>
      <SingleTweet />
    </motion.div>
  );
};

export default AnalyzeSingle;
