import { createContext, useState } from "react";

export const CounterContext = createContext();

export const CounterProvider = ({children}) => {
    const [count, setCount] = useState(0);

    const handleIncrement = () => {setCount((prev) => prev + 1)}
    const handleDecrement = () => {setCount((prev) => prev - 1)}

    const handleReset = () => {setCount(0)}

    // return {count, setCount, handleIncrement, handleDecrement, handleReset};


return (
    <CounterContext.Provider value={{count, setCount, handleIncrement, handleDecrement, handleReset}}>
        {children}
    </CounterContext.Provider>
)
};