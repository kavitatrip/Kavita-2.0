import React, { useEffect, useState } from "react";
import axios from "axios";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [currentProductsPage, setCurrentProductsPage] = useState(1);
  const perPageRecords = 8;

  const pages = [1, 2, 3, 4, 5, 6, 7];

  useEffect(() => {
    axios.get("https://dummyjson.com/products?limit=100").then((res) => {
      setProducts(res?.data?.products);
      console.log(res?.data?.products);
    });
  }, []);

//   const totalPages = products.length;
  const lastIndex = currentProductsPage * perPageRecords;
  const currentIndex = lastIndex - perPageRecords;
  const currentItems = products.slice(currentIndex, lastIndex);

//   const handlePagination = (pageNumber) => {
//     if (pageNumber >= 1 && pageNumber <= totalPages) {
//       setCurrentProductsPage(pageNumber);
//     }
//   };

  return (
    <>
      <div className="grid grid-cols-4 gap-2">
        {currentItems.map((product) => (
          <div className="border shadow-xl rounded-md p-2">
            <img className="w-30" src={product.thumbnail} />
          </div>
        ))}
      </div>

      {pages.map((item) => (
        <button
          className="border m-2 p-2 rounded-md"
          onClick={() => setCurrentProductsPage(item)}
        >
          {item}
        </button>
      ))}
    </>
  );
};

export default Products;

//
