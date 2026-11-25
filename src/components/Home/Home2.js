import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/pdp.png";
import contactCard from "../../Assets/Celine_Ly.vcard";
import Tilt from "react-parallax-tilt";
import {
  AiFillLinkedin,
  AiFillMail,
  AiFillPhone,
  AiFillSave,
} from "react-icons/ai";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
        <h1 style={{ fontSize: "2.6em"}} className="blue">
              Qui suis-je ?
            </h1>
        <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="" />
            </Tilt>
          </Col>
          <Col md={8} className="home-about-description">
            
            <p className="home-about-body">
              J'ai commencé à faire du 
              <i>
                <b className="blue"> montage vidéo </b>
              </i>
              sur YouTube à l'âge de 12 ans, puis du
              <i>
                <b className="blue"> graphisme </b>
              </i>
              à 14 ans.
              <br/>
              <br/>
              Chez <b className="blue">Patrowl</b>, j’ai appris à présenter une offre technique en travaillant sur le site vitrine et les supports commerciaux.
              <br /><br />
              Aujourd’hui, je prépare mon master à <b className="blue">SKEMA</b>. Chez <b className="blue">Conforama</b>, je sélectionne les canapés, fauteuils et banquettes proposés en exclusivité web.
            </p>
          </Col>
          
        </Row>
        <Row>
          <Col md={12} className="home-about-social">
            <h1>Contact</h1>
            <p>
              Je recherche un <span className="blue">CDI en gestion de produit dès septembre 2027</span>, en Île-de-France ou à l’international.
            </p>
            <ul className="home-about-social-links">
              <li className="social-icons">
                <a
                  aria-label="LinkedIn"
                  href="https://www.linkedin.com/in/celine-ly1/"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <AiFillLinkedin />
                </a>
              </li>
              <li className="social-icons">
                <a
                  aria-label="Envoyer un e-mail"
                  href="mailto:cln3ly@gmail.com"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <AiFillMail/>
                </a>
              </li>
              <li className="social-icons">
                <a
                  aria-label="Téléphoner"
                  href="tel:+33753458370"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <AiFillPhone />
                </a>
              </li>
              <li className="social-icons">
                <a
                  aria-label="Télécharger ma fiche contact"
                  href={contactCard}
                  download="Celine_Ly.vcf"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <AiFillSave />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
