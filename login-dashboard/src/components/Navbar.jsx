import "./Navbar.css";
import { Link } from "react-router-dom";

function Navbar({ setIsLogin }) {

  const logout = () => {
    setIsLogin(false); // 🔥 INI INTI LOGOUT
  };

  return (
    <nav className="navbar">
      <h2>💗 BellaElectro</h2>
      <div className="menu">
        <Link to="/dashboard">Dashboard</Link>
        <button onClick={logout}>Logout</button>
      </div>
    </nav>
  );
}

export default Navbar;
