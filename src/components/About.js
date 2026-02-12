import React from "react";
import "./About.css";
import profile from "../assets/profile.jpeg"; // add your image inside src/assets

function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-wrapper">

        {/* Left Side Image */}
        <div className="about-image">
          <img src={profile} alt="Subbulakshmi SG" />
        </div>

        {/* Right Side Content */}
        <div className="about-content">
          <h2>About Me</h2>

          <p>
            I'm <span>Subbulakshmi SG</span>, an aspiring MERN Stack Developer
            passionate about building modern, responsive and scalable web
            applications.
          </p>

          <div className="skills">
            <div className="skill">
              <span>HTML & CSS</span>
              <div className="progress">
                <div className="progress-bar html"></div>
              </div>
            </div>

            <div className="skill">
              <span>JavaScript</span>
              <div className="progress">
                <div className="progress-bar js"></div>
              </div>
            </div>

            <div className="skill">
              <span>React</span>
              <div className="progress">
                <div className="progress-bar react"></div>
              </div>
            </div>

            <div className="skill">
              <span>MongoDB</span>
              <div className="progress">
                <div className="progress-bar mongo"></div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;
