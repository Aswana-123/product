// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar/Navbar.jsx";

// function App() {
//   return (
//     <BrowserRouter>

//       <Navbar />

//       {/* <Routes>

//         <Route path="/" element={<Home />} />

//         <Route path="/add" element={<AddItem />} />

//         <Route path="/edit/:id" element={<EditItem />} />

//       </Routes> */}

//     </BrowserRouter>
//   );
// }

// export default App;


// import Home from "./components/Home";

// function App() {
//   return <Home />;
// }

// export default App;

import React, { useEffect, useState } from "react";
import "./App.css";
import Header from "./components/Header/Header.jsx";
import Sidebar from "./components/Sidebar/SideBar.jsx";
import ProductCard from "./components/ProductCard/ProductCard.jsx";

function App() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setFilteredProducts(data);
      });
  }, []);

  useEffect(() => {
    let result = [...products];

    // Search
    if (search !== "") {
      result = result.filter((product) =>
        product.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Category Filter
    if (category !== "all") {
      result = result.filter((product) => product.category === category);
    }

    // Sorting
    switch (sort) {
      case "low":
        result.sort((a, b) => a.price - b.price);
        break;

      case "high":
        result.sort((a, b) => b.price - a.price);
        break;

      case "az":
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;

      case "za":
        result.sort((a, b) => b.title.localeCompare(a.title));
        break;

      default:
        break;
    }

    setFilteredProducts(result);
  }, [search, category, sort, products]);

  return (
    <div className="app">
      <Header />

      <div className="dashboard">
        <Sidebar />
            
            

        <main className="main-content">
          <div className="top-bar">
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="all">All Categories</option>
              <option value="electronics">Electronics</option>
              <option value="jewelery">Jewelry</option>
              <option value="men's clothing">Men's Clothing</option>
              <option value="women's clothing">Women's Clothing</option>
            </select>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="">Sort By</option>
              <option value="low">Price Low → High</option>
              <option value="high">Price High → Low</option>
              <option value="az">Name A-Z</option>
              <option value="za">Name Z-A</option>
            </select>

            <button className="add-btn">
              + Add Product
            </button>
          </div>

          <div className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;