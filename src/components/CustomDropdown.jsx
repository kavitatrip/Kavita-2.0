import React, { useEffect, useRef, useState } from "react";

const CustomDropdown = () => {
  const options = [
    { value: "js", label: "JavaScript" },
    { value: "py", label: "Python" },
    { value: "rb", label: "Ruby" },
  ];
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    // setIsOpen(true);
    const handlerClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("click", handlerClick);

    return () => document.removeEventListener("click", handlerClick);
  }, []);

  const handleItemClick = (item) => {
    setIsOpen(false);
    setSelected(item);
  };

  return (
    <div className="b bg-blue-600" ref={dropdownRef} onClick={() => setIsOpen(!isOpen)}>
      CustomDropdown
      {selected && selected.label}
      {isOpen && (
        <ul>
          {options.map((option) => (
            <li key={option.value} onClick={() => handleItemClick(option)}>{option.label}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CustomDropdown;
