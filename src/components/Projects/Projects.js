import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import editor from "../../Assets/Projects/codeEditor.png";
import chatify from "../../Assets/Projects/chatify.png";
import bitsOfCode from "../../Assets/Projects/blog.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={chatify}
              isBlog={false}
              title="Nike Clone"
              description="The Nike website clone is a responsive React.js app featuring product listings, detail pages, and a shopping cart. It showcases React skills like component-based design, state management, and hooks, delivering a modern, user-friendly interface with smooth navigation and mobile responsiveness, simulating a real e-commerce experience."
              ghLink="https://github.com/AnkushYadav11/Nike-clone"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={bitsOfCode}
              isBlog={false}
              title="Shopping"
              description="The shopping website is a PHP and MySQL-based platform featuring product browsing, user registration, and a secure checkout system. It uses PHP for server-side logic and MySQL for data storage, providing dynamic content management and smooth transaction handling in a user-friendly, database-driven e-commerce environment."
              ghLink="https://github.com/AnkushYadav11/Shopping"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={editor}
              isBlog={false}
              title="Editor.io"
              description="The Apple website clone is a React.js frontend application that replicates Apple’s sleek design and product showcase. It uses React components and state management to create interactive product views, smooth navigation, and responsive layouts, demonstrating proficiency in building polished, user-friendly interfaces mimicking a leading tech brand’s website."
              ghLink="https://github.com/AnkushYadav11/apple_clone"    
            />
          </Col>
         
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
