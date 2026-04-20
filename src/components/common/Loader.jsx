import React from 'react';
import { motion } from 'framer-motion';
import './Loader.css';
import { GiCutDiamond } from "react-icons/gi";

const Loader = () => {
  return (
    <div className="luxury-loader-container">
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 1, 0.5],
          rotate: [0, 180, 360]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="loader-icon"
      >
        <GiCutDiamond size={48} color="var(--color-accent-gold)" />
      </motion.div>
      <motion.p
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        Loading elegance...
      </motion.p>
    </div>
  );
};

export default Loader;
