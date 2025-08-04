import React from "react";
import "../src/app.scss";
import Header from "./components/Header";
import Main from "./components/main";
import Contact from "./components/Contact";
import Section from "./components/Section";

function App() {
  return (
    <div className="App">
      <Header />
      <Main />
      <Section />
      <Contact />
    </div>
  );
}

export default App;
