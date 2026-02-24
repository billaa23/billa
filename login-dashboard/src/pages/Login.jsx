import { useState } from "react";
import axios from "../api/axios";
import "./login.css";
import { useNavigate } from "react-router-dom";

// update halaman loginn

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("/auth/login", {
        username,
        password,
      });

      // ✅ SESUAI BACKEND
      const token = res.data.accessToken;
      const role = res.data.user.role.toLowerCase().trim();

      // ✅ SIMPAN TOKEN YANG BENAR
      localStorage.setItem("token", token);
      localStorage.setItem("role", role);

      console.log("LOGIN BERHASIL:", role, token);

      // redirect
      if (role === "admin") {
        navigate("/admin");
      } else if (role === "kasir") {
        navigate("/kasir");
      } else {
        navigate("/customer");
      }

    } catch (error) {
      console.error(error);
      alert("Login gagal 😥\nCek username & password");
    }
  };

  return (
    <div className="login-wrapper">
      <form className="login-card" onSubmit={handleLogin}>
        <h2>🌸 Welcome Back 🌸</h2>
        <p>Login ke Toko Elektronik</p>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login 💕</button>
      </form>
    </div>
  );
};

export default Login;
