import { useState } from "react";
import { motion } from "framer-motion";
import { analyzeBulk } from "../api/api";
import { Bar } from "react-chartjs-2";

const BulkTweets = () => {
  const [tweets, setTweets] = useState("");
  const [results, setResults] = useState([]);
  const [chartData, setChartData] = useState({});

  const handleSubmit = async (e) => {
    e.preventDefault();
    const tweetArray = tweets.split("\n").filter(Boolean);
    if (tweetArray.length === 0) return;

    try {
      const res = await analyzeBulk(tweetArray); // POST /predict-bulk
      setResults(res);

      const positive = res.filter(r => r.sentiment === "Positive").length;
      const negative = res.filter(r => r.sentiment === "Negative").length;
      const neutral = res.filter(r => r.sentiment === "Neutral").length;

      setChartData({
        labels: ["Positive", "Negative", "Neutral"],
        datasets: [
          {
            label: "Sentiment Count",
            data: [positive, negative, neutral],
            backgroundColor: ["#198754", "#dc3545", "#6c757d"]
          }
        ]
      });
    } catch (error) {
      console.error("Error analyzing bulk tweets:", error);
      alert("Failed to analyze tweets. Please try again.");
    }
  };

  return (
    <div className="container text-center">
      <motion.h2
        className="mb-4 fw-bold"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
      </motion.h2>

      <form onSubmit={handleSubmit}>
        <textarea
          value={tweets}
          onChange={(e) => setTweets(e.target.value)}
          className="form-control mb-3"
          rows={6}
          placeholder="Paste tweets here, one per line..."
          required
        />
        <button type="submit" className="btn btn-primary">
          Analyze Bulk
        </button>
      </form>

      {results.length > 0 && (
        <motion.div className="mt-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Bar data={chartData} />
          <p className="mt-3">
            Analyzed {results.length} tweet{results.length > 1 ? "s" : ""}.
          </p>
        </motion.div>
      )}
    </div>
  );
};

export default BulkTweets;
