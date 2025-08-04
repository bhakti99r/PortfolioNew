import React, { useState } from "react";
import "../components/styles/header.scss";
import HomeIcon from "@mui/icons-material/Home";
import CloseIcon from "@mui/icons-material/Close";
import { Link } from "react-router-dom";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import { Link as ScrollLink } from "react-scroll";

const Header = () => {
  const [active, setActive] = useState(false);

  const showMenu = () => {
    setActive(!active);
  };
  return (
    <div className="header">
      <div className="header__logo">
        <h1>Bhakti </h1>
      </div>
      <nav className={`navbar ${active ? "active" : ""}`}>
        <ul>
          <div className="closed">
            <CloseIcon className="close" onClick={showMenu} />
          </div>
          <li>
            <Link to="/">
              <b>Home</b>
            </Link>
          </li>
          <li>
            <ScrollLink to="about-section" smooth={true} duration={500}>
              <b>About</b>
            </ScrollLink>
          </li>
          <li>
            <Link to="/">
              <b>Portfolio</b>
            </Link>
          </li>
          <li>
            <Link to="/">
              <b>Blogs</b>
            </Link>
          </li>
          <li>
            <ScrollLink to="contact" smooth={true} duration={500}>
              <b>Contact</b>
            </ScrollLink>
          </li>
        </ul>
      </nav>
      <div className="changer">
        <MenuBookIcon className="menu" onClick={showMenu} />
      </div>
    </div>
  );
};

export default Header;
