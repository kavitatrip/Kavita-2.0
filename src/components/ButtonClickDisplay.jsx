import axios from "axios";
import React, { useEffect, useState } from "react";

const ButtonClickDisplay = () => {
  const [storeData, setStoreData] = useState([]);
  const [error, setError] = useState("");
  const [countValue, setCountValue] = useState(null);
  const [filteredStorData, setFilteredStoreData] = useState([]);

  useEffect(() => {
    fetchStoreData();
  }, []);

  const fetchStoreData = async () => {
    try {
      const storeResponse = await axios.get(
        "https://fakestoreapi.com/products"
      );
      setStoreData(storeResponse?.data);
    //   console.log(storeResponse?.data);

    const filteredData = storeResponse?.data?.filter((data) => data.rating.count < 120);
    console.log(filteredData, 'filtered data');
    setFilteredStoreData(filteredData);
    } catch (err) {
      setError(err.message);
    }
  };

  const onClickButton = (id) => {
        //button click, countValue should show 
        const idValue = storeData.find((item) => item.id === id ? {
            ...storeData, rating: item.rating.count
        } : null);
        setCountValue(idValue);
        console.log(idValue, id)
  };


  return (
    <div>
      <ul>
        {filteredStorData.map((store) => (
            // console.log(countValue),
          <li key={store.id}>
            <button className="border m-2 p-2 rounded-xl size-30 h-10" 
            onClick={() => onClickButton(store.id)}
            >
                {store.title.slice(0, 10)}
            </button>
            <span>{store.id === countValue?.id && store.rating.count }</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ButtonClickDisplay;

//https://fakestoreapi.com/products
