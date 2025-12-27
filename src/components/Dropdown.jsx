import React, { useEffect, useState } from "react";
import axios from "axios";

const Dropdown = ({ options = [], onSelect }) => {
  const [dropdownValue, setInputValue] = useState("");
  //   const [dropdownList, setDropdownList] = useState([]);

  options = ["React","Vite", "Next.js", "Parcel", "TailwindCSS"];

  const handleChange = (e) => {
    setInputValue(e.target.value);
    if (onSelect) {
      onSelect(e.target.value);
    }
  };

  return (
    <div>
      <select onChange={handleChange} value={dropdownValue}>
       <option>Select</option>
       {options.map((item) => (
        <option key={item} value={item}>{item}</option>
       ))}
      </select>
    </div>
  );
};

export default Dropdown;
