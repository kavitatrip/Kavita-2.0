import React, { useEffect, useState } from "react";
import axios from "axios";

const Accordion = () => {
  const [displayData, setDisplayData] = useState([]);
  const [accordionId, setaccordionId] = useState(null);

  useEffect(() => {
    handleData();
  }, []);

  const handleData = async () => {
    const response = await axios.get("https://dummyjson.com/recipes");
    setDisplayData(response?.data);
    console.log(response?.data?.recipes.slice(0, 5), "handle data");
  };

  const handleAccordion = (id) => {
    setaccordionId((prevId) => (prevId === id ? null : id));
  };

  return (
    <div className="flex justify-center">
      <ul>
        {displayData?.recipes?.slice(0, 5)?.map((recipe) => (
          <div key={recipe.id}>
            <li
              className="flex 
              justify-between 
              border w-100 m-2 
              p-2 list-none cursor-pointer"
              onClick={() => handleAccordion(recipe.id)}
            >
              {recipe.cuisine}
              <span>{recipe.id === accordionId ? "⬆️" : "⬇️"}</span>
            </li>

            {accordionId === recipe.id && (
              <div className="p-3 bg-blue-200">
                <p>{recipe.name || "Accordion content goes here."}</p>
              </div>
            )}
          </div>
        ))}
      </ul>
    </div>
  );
};

export default Accordion;
