import { useEffect, useState } from "react";
import "../ecomm.css";

const Ecomm = () => {
  const [inputProduct, setInputProduct] = useState("");
  const [products, setProducts] = useState([]);
  const [cartItem, setCartItem] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    getProductsData();
  }, []);

  const getProductsData = async () => {
    const resposne = await fetch("https://fakestoreapi.com/products");
    const jsonData = await resposne.json();
    setProducts(jsonData);
    setFilteredProducts(jsonData);
  };

  const filteringProducts = (value) => {
    setInputProduct(value);
    const filteredData = products.filter((prod) =>
      prod.title.toLowerCase().includes(inputProduct.toLowerCase())
    );
    setFilteredProducts(filteredData);
  };

  const handleSort = () => {
    let result = [...filteredProducts];
    result.sort((a, b) => a.price - b.price);
    setFilteredProducts(result);
  };

  const handleCart = (productItem) => {
    let newItem = {
      id: Date.now(),
      item: productItem,
    };

    setCartItem([...cartItem, newItem]);
  };

  return (
    <div>
      <h2>Ecomm</h2>
      <h2>Cart {cartItem.length}</h2>
      <div className="flex justify-between">
        <input
        className="mx-5 border w-40 rounded-md"
          value={inputProduct}
          onChange={(e) => filteringProducts(e.target.value)}
        />
    
      <button
        className="border p-1 rounded-md bg-white text-black"
        onClick={handleSort}
      >
        Sort
      </button>
        </div>
      <div className="images-container">
        {filteredProducts.map((product) => (
          <div className="product-card">
            <img src={product.image} />
            <div>{product.title.slice(0, 20)}</div>
            <div>{product.price}</div>
            <button
              className="border p-1 rounded-md bg-black text-white"
              onClick={() => handleCart(product)}
            >
              Add To Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Ecomm;
