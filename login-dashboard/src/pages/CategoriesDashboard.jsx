import { useEffect, useState } from "react";
import axios from "../api/axios";

const CategoriesDashboard = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    axios.get("/categories")
      .then((res) => {
        const data = res.data?.data || res.data;
        setCategories(Array.isArray(data) ? data : []);
      })
      .catch(() => setCategories([]));
  }, []);

  return (
    <div>
      <h2 style={{ marginBottom: "15px" }}>🗂️ Kategori Produk</h2>

      {categories.length === 0 ? (
        <p>Belum ada kategori</p>
      ) : (
        <table className="admin-table">
          <thead>
            <tr>
              <th>No</th>
              <th>Nama Kategori</th>
              <th>Deskripsi</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((c, i) => (
              <tr key={c.id}>
                <td>{i + 1}</td>
                <td>{c.name}</td>
                <td>{c.description || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default CategoriesDashboard;
