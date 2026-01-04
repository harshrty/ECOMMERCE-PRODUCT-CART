import React, { useState, useEffect, useMemo } from "react";
import Filters from "./components/Filters";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

const App = () => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sortOrder, setSortOrder] = useState("");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) =>
        setProducts(
          data.map((p) => ({ ...p, stock: Math.floor(Math.random() * 10) }))
        )
      );
  }, []);

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => p.title.toLowerCase().includes(search.toLowerCase()))
      .filter((p) => (category === "all" ? true : p.category === category))
      .sort((a, b) => {
        if (sortOrder === "asc") return a.price - b.price;
        if (sortOrder === "desc") return b.price - a.price;
        return 0;
      });
  }, [products, search, category, sortOrder]);

  const addTocart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: Math.min(item.quantity + 1, item.stock) }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (productId, delta) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === productId
          ? {
              ...item,
              quantity: Math.max(1, Math.min(item.quantity + delta, item.stock)),
            }
          : item
      )
    );
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  return (
    <div className="container">
      <h1>Mini E-Commerce</h1>
      <div className="main-layout">
        <div className="product-section">
          <Filters
            setSearch={setSearch}
            setCategory={setCategory}
            setSortOrder={setSortOrder}
            search={search}
            category={category}
            sortOrder={sortOrder}
            categories={["all", ...new Set(products.map((p) => p.category))]}
          />
          <ProductList products={filteredProducts} addTocart={addTocart} />
        </div>
        <div className="cart-section">
          <Cart
            cartItems={cart}
            updateQuantity={updateQuantity}
            removeFromCart={removeFromCart}
          />
        </div>
      </div>
    </div>
  );
};

export default App;