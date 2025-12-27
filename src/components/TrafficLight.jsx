import React, {useState, useEffect} from "react";
// import "./style.css";

const colors = [
  {color: "Green", duration: 3000, message: 'GO'},
  {color: "Yellow", duration: 3000, message: 'Wait'},
  {color: "Red", duration: 3000, message: 'Stop'}
];

export default function TrafficLight() {
 const [lightindex, setLightIndex] = useState(0);
 const currentLight = colors[lightindex];

  useEffect(() => {
    const {duration} = currentLight;

    const timerId = setTimeout(() => {
      setLightIndex((prev) => {
       return (prev + 1) % colors.length}) 
       //it is to track light and send back to first
    }, duration);

    return () => clearTimeout(timerId);
  }, [lightindex, currentLight]);

  return (
    <div>
      <h1>Hello StackBlitz!</h1>
      {colors.map((color) => (
        <div>{color.color} {currentLight.message === color.message && currentLight.message}</div>
      ))}    
    </div>
  );
}
