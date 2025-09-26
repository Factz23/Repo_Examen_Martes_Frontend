import React from "react";

function Header() {
  return (
    <header className="header">
      <div className="logo">TechStore</div>
      <nav>
        <a href="#">Inicio</a>
        <a href="#">Productos</a>
        <a href="#">Ofertas</a>
        <a href="#">Marcas</a>
        <a href="#">Soporte</a>
      </nav>
      <div className="icons">
        <span>🔍</span>
        <span>👤</span>
        <span>🛒</span>
      </div>
    </header>
  );
}

export default Header;

