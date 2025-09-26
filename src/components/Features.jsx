import React from "react";

const features = [
  { icon: "🚚", title: "Envío Gratis", desc: "En compras +$50" },
  { icon: "✅", title: "Garantía", desc: "1 año incluido" },
  { icon: "↩️", title: "Devoluciones", desc: "30 días" },
];

function Features() {
  return (
    <section className="features">
      {features.map((f, i) => (
        <div key={i} className="feature-card">
          <span className="icon">{f.icon}</span>
          <h4>{f.title}</h4>
          <p>{f.desc}</p>
        </div>
      ))}
    </section>
  );
}

export default Features;

