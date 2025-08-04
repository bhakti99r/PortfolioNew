import React from "react";
import "./styles/main.scss";
import { Facebook, Instagram, LinkedIn, Twitter } from "@mui/icons-material";
import idPic from "./assets/id-photo.jpg";

const Main = () => {
  return (
    <div className="main">
      <div className="main__container">
        <div className="main__content">
          <div className="text">
            <p>Hello Everone !</p>
            <h1>I am Anubhav</h1>
            <p>Front-developer and designer</p>
            <div className="icons">
              <Twitter className="icon" />
              <Instagram className="icon" />
              <Facebook className="icon" />
              <LinkedIn className="icon" />
            </div>
            <div className="buttons">
              <button>See Us</button>
              <button>Hire me</button>
            </div>
          </div>
          <div className="main__img">
            <img src={idPic} alt="idPic" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Main;
