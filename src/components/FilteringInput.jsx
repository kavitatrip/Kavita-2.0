import React, { useEffect, useState } from "react";

const FilteringInput = () => {
  const [data, setData] = useState([]);
  const [input, setInput] = useState("");
  const [filteredItems, setFilteredItems] = useState([]);

  useEffect(() => {
    handleFetchData();
  }, [input]);

  const handleFetchData = async () => {
    const res = await fetch("https://fakestoreapi.com/products");
    const jsonData = await res.json();

    setData(jsonData);
    console.log(jsonData);

    const filteredData = jsonData.filter((item) =>
      item.title.toLowerCase().includes(input.toLowerCase())
    );
    setFilteredItems(filteredData);
  };
  return (
    <div>
      FilteringInput
      <div>
        <input className="border" value={input} onChange={(e) => setInput(e.target.value)}/>
      </div>
      {filteredItems.map((item) => (
        <div key={item.id}>{item.title}</div>
      ))}
    </div>
  );
};

export default FilteringInput;
