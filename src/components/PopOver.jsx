import React, { useEffect, useRef, useState } from "react";

const PopOver = () => {
  const [isVisible, setIsVisible] = useState(false);
  const popoverRef = useRef(null);

//   useEffect(() => {
//     // const handleOutsideClick = (e) => {
//     //   if (popoverRef.current && !popoverRef.current.contains(e.target)) {
//     //     setIsVisible(false);
//     //   }
//     // };

//     window.addEventListener('mousedown', () => setIsVisible(false));
//     return () => {
//       window.removeEventListener("mouseleave", () => setIsVisible(false));
//     };
//   }, [isVisible]);

  useEffect(() => {
  const handleMouseDown = () => {
    setIsVisible(false);
  };

  window.addEventListener("mousedown", handleMouseDown);

  return () => {
    window.removeEventListener("mousedown", handleMouseDown);
  };
}, []);


  const handleVisibility = () => {
    setIsVisible(!isVisible);
  };

  return (
    <div
      style={{ position: "relative", display: "inline-block" }}
      ref={popoverRef}
    >
      <div className="">
        <button onClick={handleVisibility}>Toggle Popover</button>
      </div>
      {isVisible && (
        <div
          style={{
            position: "absolute",
            height: "150px",
            width: "200px",
            top: "100%",
            left: "50%",
            transform: "translateX(-50%)",
            marginTop: "8px",
            padding: "10px",
            background: "lightyellow",
            border: "2px solid black",
          }}
        >
          <p>This is PopOver 🩵</p>
        </div>
      )}
    </div>
  );
};

export default PopOver;
