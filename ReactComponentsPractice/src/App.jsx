
import { useState } from "react";

import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Card from "./components/Card/Card";
import Button from "./components/Button/Button";
import Form from "./components/Form/Form";

import "./App.css";

function App() {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Classic Shirt",
      price: "899",
      category: "Men's Wear",
    },
    {
      id: 2,
      name: "Casual Dress",
      price: "1299",
      category: "Women's Wear",
    },
    {
      id: 3,
      name: "Classic Sneakers",
      price: "1599",
      category: "Footwear",
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");

  const addProduct = (product) => {
    const newProduct = {
      id: Date.now(),
      ...product,
    };

    setProducts([...products, newProduct]);
  };

  const clearProducts = () => {
    setProducts([]);
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <Header title="ÉLAN | Fashion Store" />

      <main className="main-container" id="home">
        <h2>Explore Our Collection</h2>

        <input
          type="text"
          className="search-input"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />

        <div className="student-list" id="products">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <Card
                key={product.id}
                name={product.name}
                price={product.price}
                category={product.category}
              />
            ))
          ) : (
            <p className="no-products">No products found.</p>
          )}
        </div>

        <Form onAddProduct={addProduct} />

        <div className="clear-button">
          <Button
            label="Clear All Products"
            onClick={clearProducts}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
