import axios from "axios";

const BASE_URL = "http://127.0.0.1:8000"; // your backend URL

// Single tweet analysis
export const analyzeSingle = async (tweet) => {
  try {
    const res = await axios.post(`${BASE_URL}/predict`, { tweet });
    return res.data; // { tweet, sentiment, confidence }
  } catch (error) {
    console.error("Error analyzing single tweet:", error);
    return { tweet, sentiment: "Error", confidence: 0 };
  }
};

// Bulk tweets analysis
export const analyzeBulk = async (tweetsArray) => {
  try {
    const res = await axios.post(`${BASE_URL}/predict-bulk`, { tweets: tweetsArray });
    return res.data; // [{ tweet, sentiment, confidence }, ...]
  } catch (error) {
    console.error("Error analyzing bulk tweets:", error);
    return [];
  }
};
