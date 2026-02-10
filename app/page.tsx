"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";

export default function ValentinePage() {
  const searchParams = useSearchParams();
  const nameParam = searchParams.get("name") || "Friend";

  // Capitalize the name
  const displayName =
    nameParam.charAt(0).toUpperCase() + nameParam.slice(1).toLowerCase();

  const [isYesClicked, setIsYesClicked] = useState(false);
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const updateSize = () =>
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const handleNoHover = () => {
    const padding = 100;
    const randomX =
      Math.random() * (windowSize.width - padding * 2) -
      (windowSize.width / 2 - padding);
    const randomY =
      Math.random() * (windowSize.height - padding * 2) -
      (windowSize.height / 2 - padding);
    setNoButtonPos({ x: randomX, y: randomY });
  };

  return (
    <main
      className="container"
      style={{ textAlign: "center", marginTop: "5rem" }}
    >
      <AnimatePresence mode="wait">
        {!isYesClicked ? (
          <motion.div
            key="ask"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.5 }}
          >
            <h1>{displayName}, will you be my valentine? ❤️</h1>

            <div
              className="btn-container"
              style={{
                marginTop: "2rem",
                display: "flex",
                justifyContent: "center",
                gap: "1rem",
              }}
            >
              <button
                className="btn-yes"
                onClick={() => setIsYesClicked(true)}
                style={{
                  padding: "0.5rem 1.5rem",
                  fontSize: "1.1rem",
                  cursor: "pointer",
                }}
              >
                Yes
              </button>

              <motion.button
                className="btn-no"
                onHoverStart={handleNoHover}
                animate={{ x: noButtonPos.x, y: noButtonPos.y }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                style={{
                  padding: "0.5rem 1.5rem",
                  fontSize: "1.1rem",
                  cursor: "pointer",
                }}
              >
                No
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="success-container"
            style={{ marginTop: "2rem" }}
          >
            <h1>Yay! Thank you {displayName}! ❤️</h1>
            <p style={{ fontSize: "1.2rem", marginBottom: "1rem" }}>
              You've made me the happiest person! 🥰
            </p>

            <motion.div style={{ position: "relative", height: "200px" }}>
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{
                    y: [-10, -50, -10],
                    opacity: [0.8, 1, 0.8],
                    rotate: [0, 10, -10, 0],
                  }}
                  transition={{ repeat: Infinity, duration: 2, delay: i * 0.3 }}
                  style={{ position: "absolute", left: `${i * 20}%` }}
                >
                  <Heart fill="#ff4d6d" color="#ff4d6d" size={32} />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
