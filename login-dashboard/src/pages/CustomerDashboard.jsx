import { useEffect, useState } from "react";
import axios from "../api/axios";
import "./Customer.css";

const CustomerDashboard = () => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
  axios.get("/products")
    .then((res) => {
      console.log("RESPON PRODUCTS:", res.data);
      const data = res.data?.data || res.data;
      setProducts(Array.isArray(data) ? data : []);
    })
    .catch((err) => {
      console.error("ERROR PRODUCTS:", err);
      setProducts([]);
    });
}, []);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index) => {
    const newCart = cart.filter((_, i) => i !== index);
    setCart(newCart);
  };

  const totalPrice = cart.reduce((sum, item) => sum + Number(item.price || 0), 0);

  const checkout = async () => {
  if (cart.length === 0) {
    alert("Keranjang masih kosong");
    return;
  }

  try {
    const items = cart.map((item) => ({
      product_id: item.id,
      price: item.price,
    }));

    await axios.post("/transactions/customer", {
    items,
    total: totalPrice,
  });


    alert("Checkout berhasil 🎉");
    setCart([]);

  } catch (err) {
    alert("Checkout gagal ❌");
  }
};


  return (
    <div className="customer-wrapper">
      <h2>🛍️ Produk</h2>

      {/* PRODUK */}
      <div className="product-grid">
        {products.map((p) => (
          <div className="product-card" key={p.id}>
            <div className="product-img">📱</div>
            <h4>{p.name}</h4>
            <p className="price">Rp {p.price}</p>
            <button onClick={() => addToCart(p)}>➕ Keranjang</button>
          </div>
        ))}
      </div>

      {/* KERANJANG */}
      <div className="cart-box">
        <h3>🧺 Keranjang</h3>

        {cart.length === 0 ? (
          <p>Keranjang masih kosong</p>
        ) : (
          <>
            <ul>
              {cart.map((item, i) => (
                <li key={i}>
                  {item.name} - Rp {item.price}
                  <button onClick={() => removeFromCart(i)}>❌</button>
                </li>
              ))}
            </ul>

            <h4>Total: Rp {totalPrice}</h4>
            <button className="checkout-btn" onClick={checkout}>
             Checkout
            </button>

          </>
        )}
      </div>
    </div>
  );
};

export default CustomerDashboard;
