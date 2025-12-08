import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi everyone! I’m <span className="purple">Ankush Yadav</span>{" "}
            from <span className="purple">Mumbai, India</span>.
            <br />
            I am an aspiring software developer with a{" "}
            <span className="purple"> Bachelor of Engineering in Electronics and Telecommunication,</span> passionate about building modern and efficient web applications.{" "}
            <br /> I have hands-on experience working with technologies like{" "}
            <span className="purple">JavaScript, React, Node.js, PHP, MySQL,</span> and{" "}
            <span className="purple">MongoDB</span>.
            <br />
            <br />
            Outside of coding, I love engaging in activities that keep me
            creative and inspired:
          </p>

          <ul>
            <li className="about-activity">
              <ImPointRight /> Playing Games 🎮
            </li>
            <li className="about-activity">
              <ImPointRight /> Writing Tech Blogs ✍️
            </li>
            <li className="about-activity">
              <ImPointRight /> Traveling and Exploring New Places 🌍
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Strive to build things that make a difference!"{" "}
          </p>
          <footer className="blockquote-footer">Ankush Yadav</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
