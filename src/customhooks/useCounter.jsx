import React, { useState } from 'react'

const useCounter = ({initialState = 0, countStep = 1}) => {
   const [count, setCount] = useState(initialState);

   const handleIncrement = () => {setCount((prev) => prev + countStep)};
   const handleDecrement = () => {setCount((prev) => prev - countStep)};

   return {count, handleIncrement, handleDecrement}

}

export default useCounter;