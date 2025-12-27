import React, { useEffect, useRef, useState } from "react";
import "../ecomm.css";

const Timer = () => {
  const [time, setTime] = useState(0);
  const [startTimer, setStartTimer] = useState(false);
  const timeRef = useRef(null);

  useEffect(() => {
    if (startTimer) {
      timeRef.current = setTimeout(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    }
    return () => clearTimeout(timeRef);
  }, [startTimer, time]);

  const handleReset = () => {
    clearTimeout(timeRef.current);
    // setStartTimer(true);
    setTime(0);
  };

  const handleStop = () => {
    setStartTimer(false);
    clearTimeout(timeRef.current);
  };

  return (
    <div>
      <div>{time}</div>
      <div className="button-display">
        <button
          style={{
            border: "1px solid yellowgreen",
            padding: "5px",
            borderRadius: "5px"
          }}
          onClick={() => setStartTimer(true)}
        >
          Start
        </button>
        <button
          style={{
            border: "1px solid yellowgreen",
            padding: "5px",
            borderRadius: "5px",
          }}
          onClick={handleReset}
        >
          Reset
        </button>
        <button
          style={{
            border: "1px solid yellowgreen",
            padding: "5px",
            borderRadius: "5px",
          }}
          onClick={handleStop}
        >
          Stop
        </button>
      </div>
    </div>
  );
};

export default Timer;
