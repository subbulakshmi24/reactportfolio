import React from "react";

function Hero() {
  return (
    <section className="hero">
      <h1>Hello, I'm Subbulakshmi SG</h1>
      <h2>Aspiring MERN Stack Developer</h2>
      <p>
        I build modern, responsive, and scalable web applications
        using the MERN stack.
      </p>

      {/* Buttons Container */}
      <div className="hero-buttons" style={{ marginTop: "20px", display: "flex", gap: "15px", justifyContent: "center" }}>
        {/* Resume Download Button */}
        <a
          href="/resume.pdf"          // make sure resume.pdf is in your public folder
          download="SG_Subbulakshmi_Resume.pdf"
          className="resume-btn"
        >
          Download Resume
        </a>

    
      </div>
    </section>
  );
}

export default Hero;

