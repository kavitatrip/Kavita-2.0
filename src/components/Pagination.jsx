import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import "../styles.css";

export default function Pagination() {
  const [productsData, setProductsData] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  const perPageProducts = 10;

  const totalProducts = productsData.length;
  const startPage = currentPage * perPageProducts;
  const lastpage = startPage + perPageProducts;
  const currentItems = productsData.slice(startPage, lastpage);

  useEffect(() => {
    handleFetch();
  }, []);

  const handleFetch = async () => {
    const response = await fetch("https://dummyjson.com/products?limit=150");
    const json = await response.json();

    console.log(json.products);
    setProductsData(json.products);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handlePrevPage = () => {
    setCurrentPage((prev) => prev - 1);
  };

  const handleNextPage = () => {
    setCurrentPage((prev) => prev + 1);
  };

  return (
    <div className="App">
      <div>
        <button disabled={currentPage === 0} onClick={() => handlePrevPage()}>
          ◀️
        </button>
        {[...Array(perPageProducts).keys()].map((num) => (
          <span
            className="pagination-container"
            onClick={() => handlePageChange(num)}
          >
            {num}
          </span>
        ))}
        <button
          disabled={currentPage === totalProducts}
          onClick={() => handleNextPage()}
        >
          ▶️
        </button>
      </div>
      <div className="product-container">
        {currentItems.map((p) => (
          <ProductCard
            key={p.id}
            image={p.thumbnail}
            title={p.title.slice(0, 15)}
            price={p.price}
          />
        ))}
      </div>
    </div>
  );
}
