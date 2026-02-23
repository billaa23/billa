import { useNavigate } from "react-router-dom";
import "../pages/Admin.css";

const AdminSidebar = ({ setMenu }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/");
  };

  return (
    <div className="admin-sidebar">
      <h2>🛍️ Admin</h2>

      <ul>
        <li onClick={() => setMenu("dashboard")}>Dashboard</li>
        <li onClick={() => setMenu("products")}>Produk</li>
        <li onClick={() => setMenu("categories")}>Kategori</li>
        <li onClick={() => setMenu("transactions")}>Transaksi</li>
      </ul>

      {/* LOGOUT */}
      <button className="logout-btn" onClick={handleLogout}>
        🚪 Logout
      </button>
    </div>
  );
};

export default AdminSidebar;
