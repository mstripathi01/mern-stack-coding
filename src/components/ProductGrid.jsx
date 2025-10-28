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
    const sorted = [...filtered].sort((a, b) => {
      if (type === "price") return a.price - b.price;
      if (type === "title") return a.title.localeCompare(b.title);
      if (type === "rating") return b.rating - a.rating;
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
          Sort by Price {sortType === "price" ? "⬆️" : ""}
        </button>

        <button
          onClick={() => handleSort("title")}
          style={{ marginLeft: "10px" }}
        >
          Sort by Title {sortType === "title" ? "⬆️" : ""}
        </button>

        <button
          onClick={() => handleSort("rating")}
          style={{ marginLeft: "10px" }}
        >
          Sort by Rating {sortType === "rating" ? "⬆️" : ""}
        </button>
      </div>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          textAlign: "left",
        }}
      >
        <thead>
          <tr style={{ background: "#eee" }}>
            <th style={{ padding: "10px", border: "1px solid #ccc" }}>Title</th>
            <th style={{ padding: "10px", border: "1px solid #ccc" }}>
              Description
            </th>
            <th style={{ padding: "10px", border: "1px solid #ccc" }}>Price</th>
            <th style={{ padding: "10px", border: "1px solid #ccc" }}>Brand</th>
            <th style={{ padding: "10px", border: "1px solid #ccc" }}>
              Rating
            </th>
            <th style={{ padding: "10px", border: "1px solid #ccc" }}>
              Category
            </th>
          </tr>
        </thead>
        <tbody>
          {filtered.length > 0 ? (
            filtered.map((item) => (
              <tr key={item.id}>
                <td
                  style={{
                    padding: "10px",
                    border: "1px solid #ccc",
                    color: "blue",
                    cursor: "pointer",
                    textDecoration: "underline",
                  }}
                  onClick={() => setSelectedProduct(item)}
                >
                  {item.title}
                </td>
                <td style={{ padding: "10px", border: "1px solid #ccc" }}>
                  {item.description.substring(0, 50)}...
                </td>
                <td style={{ padding: "10px", border: "1px solid #ccc" }}>
                  ${item.price}
                </td>
                <td style={{ padding: "10px", border: "1px solid #ccc" }}>
                  {item.brand}
                </td>
                <td style={{ padding: "10px", border: "1px solid #ccc" }}>
                  ⭐ {item.rating}
                </td>
                <td style={{ padding: "10px", border: "1px solid #ccc" }}>
                  {item.category}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" style={{ textAlign: "center", padding: "20px" }}>
                Loading or No Data Found...
              </td>
            </tr>
          )}
        </tbody>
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
          <div
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "8px",
              minWidth: "320px",
              maxWidth: "400px",
              position: "relative",
              boxShadow: "0 0 10px rgba(0,0,0,0.3)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3>{selectedProduct.title}</h3>
            <img
              src={selectedProduct.thumbnail}
              alt={selectedProduct.title}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "contain",
                marginBottom: "10px",
              }}
            />
            <p>{selectedProduct.description}</p>
            <p>
              <b>Price:</b> ${selectedProduct.price}
            </p>
            <p>
              <b>Brand:</b> {selectedProduct.brand}
            </p>
            <p>
              <b>Rating:</b> ⭐ {selectedProduct.rating}
            </p>
            <p>
              <b>Category:</b> {selectedProduct.category}
            </p>

            <button
              style={{
                background: "red",
                color: "#fff",
                padding: "8px 12px",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
                marginTop: "10px",
              }}
              onClick={closePopup}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductGrid;
