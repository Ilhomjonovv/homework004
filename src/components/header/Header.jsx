import React, { useEffect, useState } from "react";
import "./Header.scss"

const Header = () => {
  return (
    <header className="header">
      <div className="container">
          <div className="header__wrapper">
              <div>
                <h1>API</h1>
              </div>
              <ul className="header__item">
                <li>
                  <a href="#Products">Product</a>
                </li>
                <li>
                  <a href="#Maqolalar">Maqola</a>
                </li>
                <li>
                  <a href="#Users">User</a>
                </li>
                <li>
                  <a href="#Maxsulot">Maxsuotlar</a>
                </li>
              </ul>
          </div>
      </div>
    </header>
  );
};

export default Header;
