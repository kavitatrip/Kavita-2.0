import React, { useEffect, useState } from "react";
import useThrottle from "../customhooks/useThrottle";

const WindowResizeComponent = () => {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  const throttleSize = useThrottle(size, 100);

  useEffect(() => {
    const handleResize = () => {
      setSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });

      console.log(size, "size ???");
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div>
      WindowResizeComponent
      {throttleSize.width}
      {throttleSize.height}
    </div>
  );
};

export default WindowResizeComponent;
