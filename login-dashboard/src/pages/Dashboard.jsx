import { useState } from "react";
import AdminSidebar from "../components/AdminSidebar";
import AdminProducts from "../components/AdminProducts";
import CategoriesDashboard from "./CategoriesDashboard";
import TransactionsDashboard from "./TransactionsDashboard";
import "./Admin.css";

const Dashboard = () => {
  const [menu, setMenu] = useState("dashboard");

  const renderContent = () => {
  if (menu === "products") return <AdminProducts />;
  if (menu === "categories") return <CategoriesDashboard />;
  if (menu === "transactions") return <TransactionsDashboard />;

  // DEFAULT DASHBOARD
  return (
    <>
      <div className="dashboard-cards">
  <div className="card pink" onClick={() => setMenu("products")}>
    <span className="icon">📦</span>
    <h3>Produk</h3>
    <p>Kelola data produk</p>
  </div>

  <div className="card purple" onClick={() => setMenu("categories")}>
    <span className="icon">🗂️</span>
    <h3>Kategori</h3>
    <p>Kelola kategori</p>
  </div>

  <div className="card orange" onClick={() => setMenu("transactions")}>
    <span className="icon">💳</span>
    <h3>Transaksi</h3>
    <p>Lihat transaksi</p>
  </div>

  <div className="card green">
    <span className="icon">👥</span>
    <h3>User</h3>
    <p>Kelola user</p>
  </div>
</div>

    </>
  );
};


  return (
    <div className="admin-layout">
      <AdminSidebar setMenu={setMenu} />
      <div className="admin-content">
        {renderContent()}
      </div>
    </div>
  );
};

export default Dashboard;
