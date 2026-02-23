import { useEffect, useState } from "react";
import axios from "../api/axios";

const AdminProducts = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("/products")
      .then((res) => {
        const data = res.data?.data || res.data;
        setProducts(Array.isArray(data) ? data : []);
      })
      .catch(() => setProducts([]));
  }, []);

  return (
    <div>
      <h2 style={{ marginBottom: "15px" }}>📦 Daftar Produk</h2>

      {products.length === 0 ? (
        <p>Belum ada produk</p>
      ) : (
        <table className="admin-table">
          <thead>
            <tr>
              <th>No</th>
              <th>Nama Produk</th>
              <th>Harga</th>
              <th>Kategori</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p, i) => (
              <tr key={p.id}>
                <td>{i + 1}</td>
                <td>{p.name}</td>
                <td>Rp {p.price}</td>
                <td>{p.category || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminProducts;
