import React from "react";
import "./styles/Contact.scss";
import { ArrowBack } from "@mui/icons-material";
import { Link } from "react-router-dom";

const Contact = () => {
  return (
    <div className="contact" id="contact">
      <Link to="">
        <ArrowBack className="arrow" />
      </Link>
      <div className="inputs">
        <h1>Contact Me</h1>
        <input type="text" placeholder="Name" />
        <input type="text" placeholder="Email" />
        <textarea
          type="text"
          placeholder="Message"
          className="message"
          rows={4}
        />
        <button>Send</button>
      </div>
    </div>
  );
};

export default Contact;
