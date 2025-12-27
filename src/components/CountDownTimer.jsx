import { useEffect, useState, useRef } from "react";

export default function CountDownTimer() {
  const [time, setTime] = useState(500);
  const timerId = useRef();
  const [startTimer, setStartTimer] = useState(false)

  useEffect(() => {
    if(startTimer){
      timerId.current = setInterval(() => {
      console.log("Time", time);
        setTime((prevTime) => prevTime - 1)
    }, 1000);
    }
   return () =>  {
    clearInterval(timerId.current);
    }
  }, [startTimer]);

  const handleStart = () => {
    setStartTimer(true);
  };

  const handleStop = () => {
    setStartTimer(false);
    clearInterval(timerId.current);
  };

  return (
    <>
      <h2>Timer</h2>
      <div>
        <span>{time}</span>
        <div>
          <button onClick={handleStart}>StartTimer</button>
          <button onClick={handleStop}>StopTimer</button>
        </div>
      </div>
    </>
  );
}
