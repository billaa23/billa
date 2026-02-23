import { useEffect, useState } from "react";
import axios from "../api/axios";

const TransactionsDashboard = () => {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    axios.get("/transactions")
      .then((res) => {
        const data = res.data?.data || res.data;
        setTransactions(Array.isArray(data) ? data : []);
      })
      .catch(() => setTransactions([]));
  }, []);

  return (
    <div>
      <h2 style={{ marginBottom: "15px" }}>💳 Transaksi</h2>

      {transactions.length === 0 ? (
        <p>Belum ada transaksi</p>
      ) : (
        <table className="admin-table">
          <thead>
            <tr>
              <th>No</th>
              <th>Tanggal</th>
              <th>Customer</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((t, i) => (
              <tr key={t.id}>
                <td>{i + 1}</td>
                <td>{new Date(t.created_at).toLocaleDateString()}</td>
                <td>{t.customer_name || "-"}</td>
                <td>Rp {t.total}</td>
                <td>{t.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default TransactionsDashboard;
