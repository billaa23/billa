import "./dashboard.css";

function ProductCard({ product }) {
  return (
   <div className="product-card" key={p.id}>
  <div className="product-img">📦</div>
  <h4>{p.name}</h4>
  <p>Harga: Rp {p.price}</p>
  <button onClick={() => addToCart(p)}>
    ➕ Tambah
  </button>
</div>

  );
}

export default ProductCard;
