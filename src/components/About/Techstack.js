import React from "react";
import { Col, Row } from "react-bootstrap";
import Javascript from "../../Assets/TechIcons/Javascript.svg";
import Node from "../../Assets/TechIcons/Node.svg";
import ReactIcon from "../../Assets/TechIcons/React.svg";
import Java from "../../Assets/TechIcons/Java.svg";
import Typescript from "../../Assets/TechIcons/Typescript.svg";
import Git from "../../Assets/TechIcons/Git.svg";
import Mongo from "../../Assets/TechIcons/Mongo.svg";
import SQL from "../../Assets/TechIcons/mysql.png";
import Redux from "../../Assets/TechIcons/Redux.svg";
import Tailwind from "../../Assets/TechIcons/Tailwind.svg";
import Html from "../../Assets/TechIcons/html.svg";
import Css from "../../Assets/TechIcons/css.svg";
import Php from "../../Assets/TechIcons/php.svg";
import Express from "../../Assets/TechIcons/express.svg";
import Next from "../../Assets/TechIcons/Next.svg";
import Bootstrap from "../../Assets/TechIcons/Bootstrap.png";


function Techstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      <Col xs={4} md={2} className="tech-icons">
        <img src={Html} alt="HTML" height={30} width={30}/>
        <div className="tech-icons-text">HTML 5</div>
      </Col>
     <Col xs={4} md={2} className="tech-icons">
        <img src={Css} alt="Css" height={30} width={30}/>
        <div className="tech-icons-text">Css</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <img src={Php} alt="PHP" height={30} width={30}/>
        <div className="tech-icons-text">PHP</div>
      </Col>

      <Col xs={4} md={2} className="tech-icons">
        <img src={Javascript} alt="javascript" />
        <div className="tech-icons-text">Javascript</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <img src={Typescript} alt="typescript" />
        <div className="tech-icons-text">Javascript</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <img src={Node} alt="node" />
        <div className="tech-icons-text">Node.Js</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <img src={ReactIcon} alt="react" />
        <div className="tech-icons-text">React.Js</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <img src={Mongo} alt="mongoDb" />
        <div className="tech-icons-text">Mongo DB</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <img src={Express} alt="Express" height={30} width={30}/>
        <div className="tech-icons-text">Express js</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <img src={Redux} alt="redux" />
        <div className="tech-icons-text">Redux</div>
      </Col>

      <Col xs={4} md={2} className="tech-icons">
        <img src={Git} alt="git" />
        <div className="tech-icons-text">Git</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <img src={SQL} alt="SQL" height={25} width={35}/>
        <div className="tech-icons-text">MySql</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <img src={Next} alt="Next js" height={25} width={35}/>
        <div className="tech-icons-text">Next js</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <img src={Java} alt="haskell" />
        <div className="tech-icons-text">Java</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <img src={Tailwind} alt="tailwind" />
        <div className="tech-icons-text">Tailwind CSS</div>
      </Col>
       <Col xs={4} md={2} className="tech-icons">
        <img src={Bootstrap} alt="Bootstrap" height={25} width={28} />
        <div className="tech-icons-text">Bootstrap</div>
      </Col>
    </Row>
  );
}

export default Techstack;
