import About from "./about";
import Research from "./research";
import ContactForm from "./contact";
import React from "react";

function Home() {
  return (
    <div className="Home">
    <About></About>
    <Research></Research>
    <ContactForm></ContactForm>

     </div>
  );
}

export default Home;