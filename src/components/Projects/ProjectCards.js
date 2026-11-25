import React from "react";
import Card from "react-bootstrap/Card";
import { MdOpenInNew } from "react-icons/md";

function ProjectCards(props) {
  return (
    <Card className="project-card-view">
      <Card.Img variant="top" src={props.imgPath} alt={props.title} />
      <Card.Body>
        <Card.Title className="blue">{props.title}</Card.Title>
        <Card.Text style={{ textAlign: "justify" }}>
          {props.description}
        </Card.Text>
        {props.demoLink && (
          <a
            className="btn btn-primary"
            href={props.demoLink}
            target="_blank"
            rel="noopener noreferrer"
            style={{ marginLeft: "10px" }}
          >
            <MdOpenInNew /> &nbsp;
            {"Découvrir le projet"}
          </a>
        )}
      </Card.Body>
    </Card>
  );
}
export default ProjectCards;
