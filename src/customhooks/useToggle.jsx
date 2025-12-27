import React, { useState } from 'react'

const useToggle = (toggleState = false) => {
    const [toggle, setToggle] = useState(toggleState); 

    const handleToggle =() => {
        setToggle(!toggle);
    };
        
  return {toggleState, handleToggle};
}

export default useToggle;