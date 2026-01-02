import { useState } from "react";
import { motion } from "framer-motion";
import { analyzeSingle } from "../api/api"; // ✅ corrected import

const SingleTweet = () => {
  const [tweet, setTweet] = useState("");
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await analyzeSingle(tweet); // ✅ corrected function
    setResult(res);
  };

  return (
    <div className="container text-center">
      <motion.h2
        className="mb-4 fw-bold"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
      </motion.h2>

      <form onSubmit={handleSubmit} className="mb-4">
        <input
          type="text"
          value={tweet}
          onChange={(e) => setTweet(e.target.value)}
          className="form-control mb-3"
          placeholder="Type a tweet..."
          required
        />
        <button type="submit" className="btn btn-primary">
          Analyze
        </button>
      </form>

      {result && (
        <motion.div
          className={`p-3 rounded shadow-sm ${
            result.sentiment === "Positive" ? "bg-success text-white" : "bg-danger text-white"
          }`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <h5>Sentiment: {result.sentiment}</h5>
          <p>Confidence: {(result.confidence * 100).toFixed(1)}%</p>
        </motion.div>
      )}
    </div>
  );
};

export default SingleTweet;
