import React, { useContext, useEffect, useState } from "react";
import { CartItems } from "../utilities/CartContext";

const ProductsList = () => {
  const [productLists, setProductLists] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [currentPages, setCurrentPages] = useState(1);

  const { itemsCount, handleCartCounts } = useContext(CartItems);
  const pageNumbers = [1, 2, 3, 4, 5];

  useEffect(() => {
    handleFetchProducts();
  }, []);

  const totalPages = productLists.length;
  const perPages = 10;
  const lastIndex = currentPages * perPages; //1 * 10
  const currentIndex = lastIndex - perPages; // 10 - 10
  const currentItems = productLists.slice(currentIndex, lastIndex);

  const handlePages = (pageNumber) => {
    if (pageNumber <= totalPages && pageNumber >= 1) {
      setCurrentPages(pageNumber);
    }
  };

  const handleFetchProducts = async () => {
    try {
      const response = await fetch("https://dummyjson.com/products");
      const jsonData = await response.json();
      setProductLists(jsonData?.products);
    } catch (err) {
      console.error(err.message);
    } finally {
      console.log("runs always");
    }
  };

  const handleCart = (item) => {
    let newItem = {
      id: Date.now(),
      item: item,
    };
    setCartItems([...cartItems, newItem]);
    console.log(cartItems.length);
  };

  return (
    <>
      <div className="text-right"> Cart : {itemsCount}</div>
      <div className="grid grid-cols-6 gap-2">
        {currentItems?.map((product) => (
          <div key={product.id} className="border rounded-xl">
            <img src={product.thumbnail} />
            {product.title}
            <div>
              <button
                className="mx-2 px-2 text-right rounded-xs bg-gray-200"
                onClick={handleCartCounts}
              >
                Add
              </button>
            </div>
          </div>
        ))}
      </div>

      {pageNumbers.map((nbr) => (
        <button className="m-2" onClick={() => handlePages(currentPages + 1)}>
          {nbr}
        </button>
      ))}
      <div className="text-right">
        <button className="px-2" onClick={() => handlePages(currentPages - 1)}>
          Prev
        </button>
        <button className="px-2" onClick={() => handlePages(currentPages + 1)}>
          Next
        </button>
      </div>
    </>
  );
};

export default ProductsList;
