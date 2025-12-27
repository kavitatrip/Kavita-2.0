import React, { useContext, useRef } from "react";
import { CounterContext } from "../utilities/CounterContext";
import usePrevious from "../customhooks/usePrevious";
import useCounter from "../customhooks/useCounter";

const CounterApp = () => {
 
  const {count, handleIncrement, handleDecrement} = useCounter(0);
  const previousValue = usePrevious(count);

  return (
    <div>
      <span>{count}</span>
     <div>
<button onClick={handleIncrement}>Increment</button>
      <button onClick={handleDecrement}>Decrement</button>
     </div>
      {previousValue}
    </div>
  )
};

export default CounterApp;
