import React from "react";
import { Container, Button } from "react-bootstrap";
import { AiOutlineDownload } from "react-icons/ai";
import Particle from "../Particle";
import pdf from "../../Assets/CV_Celine_LY.pdf";

export default function Resume() {
  return (
    <Container fluid className="resume-section">
      <Particle />
      <h1>Mon CV</h1>
      <object className="resume-preview" data={pdf} type="application/pdf" aria-label="CV de Céline Ly">
        <a href={pdf}>Ouvrir le CV au format PDF</a>
      </object>
      <Button href={pdf} download="CV_Celine_LY.pdf">
        <AiOutlineDownload /> Télécharger le CV
      </Button>
    </Container>
  );
}
