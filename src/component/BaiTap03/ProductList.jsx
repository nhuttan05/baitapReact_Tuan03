/* eslint-disable react-hooks/purity */

import React, { useMemo, useState } from 'react'
import "./ProductList.css";
const MOCK_PRODUCT = Array.from({ length: 5000}, (_, index) => ({
      id: index + 1,
      name: `Sản phẩm ${index + 1}`,
      price: Math.floor(Math.random() * 1000) + 10,
    }));

function Product() {
    const [searchTerm, setSearchTerm] = useState("");
    const [minPrice, setMinPrice] = useState(0);

    const filteredProducts = useMemo(() => {
      const start = performance.now();

      const result = MOCK_PRODUCT.filter((p) => {
        return (
          p.name.toLowerCase().includes(searchTerm.toLowerCase()) && p.price >= minPrice
        );
      });

      const end = performance.now();
      console.log(`Thời gian lọc: ${(end - start).toFixed(2)}ms`);
      return result;
    }, [searchTerm, minPrice]);

    const totalAmount = useMemo(() => {
      const start = performance.now();

      const total = filteredProducts.reduce((sum, p) => sum + p.price, 0);
      const end = performance.now();
      console.log(`Thời gian tính tổng: ${(end - start).toFixed(2)}ms`);
      return total;
    }, [filteredProducts]);
  return (
    <div className="product-wrapper">
      <header className="product-header">
        <h2>Bài tập 03</h2>
      </header>

      <section className="filter-section">
        <div className="input-group">
          <label>Tìm kiếm:</label>
          <input
            type="text"
            placeholder="Nhập tên sản phẩm..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Giá tối thiểu: <strong>{minPrice}$</strong></label>
          <input
            type="range"
            min="0"
            max="1000"
            value={minPrice}
            onChange={(e) => setMinPrice(Number(e.target.value))}
          />
        </div>
      </section>

      <section className="summary-section">
        <p>Tìm thấy: <strong>{filteredProducts.length}</strong> sản phẩm</p>
        <p>Tổng tiền: <strong className="total-price">{totalAmount.toLocaleString()}$</strong></p>
      </section>

      <div className="table-container">
        <table className="product-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Tên sản phẩm</th>
              <th>Giá</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.slice(0, 50).map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.name}</td>
                <td>{p.price}$</td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredProducts.length > 50 && (
          <div className="table-footer">Hiển thị giới hạn 50/5000 kết quả để tối ưu DOM</div>
        )}
      </div>
    </div>
  );
}

export default Product