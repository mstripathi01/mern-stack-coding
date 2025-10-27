import React, { useState, useEffect } from "react";

const ProductGrid = () => {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [sortType, setSortType] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setFiltered(data.products);
      });
  }, []);

  const handleSort = (type) => {
    const sorted = [...filtered].products.sort((a, b) => {
      if (type === "price") return a.price - b.price;
      if (type === "title") return a.title.description(b.title);
      return 0;
    });
    setFiltered(sorted);
    setSortType(type);
  };

  const handleFilter = (e) => {
    const keyword = e.target.value.toLowerCase();
    const filterdList = products.filter((p) =>
      p.title.toLowerCase().includes(keyword)
    );
    setFiltered(filterdList);
  };

  const closePopup = () => {
    setSelectedProduct(null);
  };

  console.log(filtered, "filtered -->");

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Product Grid</h2>
      <div style={{ marginBottom: "15px" }}>
        <input
          type="text"
          placeholder="search by title"
          onChange={handleFilter}
          style={{
            padding: "8px",
            marginRight: "10px",
            borderRadius: "2px",
            border: "1px solid #000",
          }}
        />
        <button onClick={() => handleSort("price")}>
          Sort By price ... {sortType === "price" ? "-->" : ""}
        </button>
        <button
          onClick={() => handleSort("title")}
          style={{ marginLeft: "10px" }}
        >
          Sort By title... {sortType === "title" ? "-->" : ""}
        </button>
      </div>
      <table>
        <thead>
          <tr style={{ background: "#eee" }}>
            <th>Title</th>
            <th>Description</th>
            <th>Price</th>
            <th>Rating</th>
            <th>Stock</th>
            <th>Brand</th>
            <th>Category</th>
          </tr>
          <tbody>
            {filtered.length > 0 ? (
                filtered.map((item) => {
              <tr key={item.id}>
                <td
                  style={{ padding: "10px" }}
                  onClick={() => setSelectedProduct(item)}
                >
                  {item.title}
                </td>
                <td style={{ padding: "10px" }}>
                  {item.description.substring(0, 50)}
                </td>
                <td style={{ padding: "10px" }}>${item.price}</td>
                <td style={{ padding: "10px" }}>{item.rating}</td>
                <td style={{ padding: "10px" }}>{item.stock}</td>
                <td style={{ padding: "10px" }}>{item.brand}</td>
                <td style={{ padding: "10px" }}>{item.category}</td>
              </tr>;
            })
        ):(
            <p>Loading Table data...</p>
        )}
          </tbody>
        </thead>
      </table>

      {selectedProduct && (
        <div
          style={{
            position: "fixed",
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.5)",
            alignItems: "center",
            justifyContent: "center",
          }}
          onClick={closePopup}
        >
          <div>
            <img src={selectedProduct.image} alt={selectedProduct.title} />
            <p>{selectedProduct.description}</p>
            <button onClick={closePopup}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductGrid;
