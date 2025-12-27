import axios from "axios";
import React, { useEffect, useState } from "react";
import { useDebounce } from "../customhooks/useDebounce";

const SearchWithFilter = () => {
  const [options, setOptions] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [filteredItems, setFilteredItems] = useState([]);

  const debouncedQuery = useDebounce(inputValue, 400); // 400ms is typical

  // Fetch once
  useEffect(() => {
    const fetchItems = async () => {
      const response = await axios.get("https://fakestoreapi.com/products");
      setOptions(response.data);
      setFilteredItems(response.data); // initial state
    };

    fetchItems();
  }, []);

  // Filter automatically when debounce is done
  useEffect(() => {
    if (!debouncedQuery) {
      setFilteredItems(options);
      return;
    }

    const filtered = options.filter((item) =>
      item.title.toLowerCase().includes(debouncedQuery.toLowerCase())
    );

    setFilteredItems(filtered);
  }, [debouncedQuery, options]);

  return (
    <div>
      <input
        className="border rounded-md px-2"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Search..."
      />

      <div className="mt-2">
        {filteredItems.map((item) => (
          <div key={item.id} className="text-wrap py-1">
            {item.title}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchWithFilter;
