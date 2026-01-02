import React from "react";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <motion.footer
      className="text-center py-3 mt-5 border-top"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <p className="mb-0">
        &copy; {new Date().getFullYear()} Twitter Sentiment Analyzer. All rights reserved.
      </p>
    </motion.footer>
  );
};

export default Footer;
