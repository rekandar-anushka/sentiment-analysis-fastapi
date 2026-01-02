import React from "react";
import BulkTweets from "../components/BulkTweets";
import { motion } from "framer-motion";

const AnalyzeBulk = () => {
  return (
    <motion.div
      className="container text-center pt-5"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="mb-4 fw-bold">Analyze Multiple Tweets</h2>
      <p className="lead mb-4">Paste multiple tweets (one per line) and see sentiment analysis.</p>
      <BulkTweets />
    </motion.div>
  );
};

export default AnalyzeBulk;
