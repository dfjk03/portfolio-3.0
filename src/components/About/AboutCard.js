import React from "react";
import Card from "react-bootstrap/Card";
import { IoIosCheckmark } from "react-icons/io";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Chez <span className="blue">Conforama</span>, je suis l’offre web de 13 catégories de sièges. Je compare les références, échange avec les fournisseurs et propose ma sélection à ma tutrice.
            <br /><br />
            À SKEMA, je préside le Motor Sport Club, où je coordonne 15 personnes et suis 14 partenariats.
          </p>
          <ul>
            <li className="about-activity">
              <IoIosCheckmark /> Veille concurrentielle et analyse de gamme
            </li>
            <li className="about-activity">
              <IoIosCheckmark /> Fiches produit et merchandising digital
            </li>
            <li className="about-activity">
              <IoIosCheckmark /> Gestion de projet et d'équipe
            </li>
          </ul>
          <p>
            Ma devise est : <span className="blue">"Memento audere semper"</span>
          </p>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
