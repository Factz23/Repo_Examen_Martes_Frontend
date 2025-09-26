import React from "react";

const products = [
  {
    category: "Smartphones",
    name: "Smartphone Pro Max",
    price: "$899.99",
    rating: "⭐ 4.8",
    image: "https://images.unsplash.com/photo-1627691673558-cf76f304f273?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwbGFwdG9wJTIwaGVhZHBob25lcyUyMHRlY2h8ZW58MXx8fHwxNzU4NTY0NTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    category: "Gaming",
    name: "Gaming Setup Complete",
    price: "$1,299.99",
    rating: "⭐ 4.9",
    image: "https://images.unsplash.com/photo-1733945761533-727f49908d70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBzZXR1cCUyMGNvbXB1dGVyfGVufDF8fHx8MTc1ODQ0MjExM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    category: "Audio",
    name: "Wireless Earbuds Pro",
    price: "$199.99",
    rating: "⭐ 4.7",
    image: "https://images.unsplash.com/photo-1755182529034-189a6051faae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlbGVzcyUyMGVhcmJ1ZHMlMjBtb2Rlcm58ZW58MXx8fHwxNzU4NTY0NTY4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
];

function Products() {
  return (
    <section className="products">
      <h2>Productos Destacados</h2>
      <p>Descubre nuestros productos más populares con las mejores ofertas y tecnología de vanguardia.</p>
      <div className="product-grid">
        {products.map((p, i) => (
          <div key={i} className="product-card">
            <img src={p.image} alt={p.name} />
            <div className="product-info">
              <small>{p.category}</small>
              <h3>{p.name}</h3>
              <p className="rating">{p.rating}</p>
              <p className="price">{p.price}</p>
              <button className="btn-primary">Agregar</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Products;
