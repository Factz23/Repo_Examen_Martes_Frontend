import React from "react";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>La Mejor Tecnología al Mejor Precio</h1>
        <p>
          Descubre nuestra amplia selección de productos tecnológicos de última
          generación. Desde smartphones hasta laptops, tenemos todo lo que
          necesitas para estar conectado.
        </p>
        <div className="hero-buttons">
          <button className="btn primary">Ver Productos</button>
          <button className="btn secondary">Ofertas Especiales</button>
        </div>
        <div className="features-mini">
          <div>
            <p>🚚 Envío Gratis</p>
            <small>En compras +$50</small>
          </div>
          <div>
            <p>🛡️ Garantía</p>
            <small>1 año incluido</small>
          </div>
          <div>
            <p>↩️ Devoluciones</p>
            <small>30 días</small>
          </div>
        </div>
      </div>
      <div className="hero-img">
        <img
          src="https://images.unsplash.com/photo-1758467700789-d6f49099c884?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwZWxlY3Ryb25pY3MlMjBzdG9yZSUyMHByb2R1Y3RzfGVufDF8fHx8MTc1ODU2NDUzNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Apple Store"
        />
      </div>
    </section>
  );
}

export default Hero;
