import React, { useState, useEffect } from "react";

/**
 * Week 2 Extra Practice Task:
 * Combines Props, useState, and useEffect with cleanup.
 */
export function StudySessionCard({ topic = "React Hooks" }) {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const timerId = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [isRunning]);

  return (
    <div style={{ border: "1px solid #ddd", borderRadius: 8, padding: 16, maxWidth: 320 }}>
      <h3>Topic: {topic}</h3>
      <p>Elapsed Time: {seconds}s</p>
      <button onClick={() => setIsRunning((prev) => !prev)}>
        {isRunning ? "Pause" : "Start"}
      </button>
      <button onClick={() => { setIsRunning(false); setSeconds(0); }} style={{ marginLeft: 8 }}>
        Reset
      </button>
    </div>
  );
}

export default StudySessionCard;
