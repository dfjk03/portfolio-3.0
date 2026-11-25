import React, { useState } from "react";

const compositions = [
  { label: "2 places", image: "duo", description: "Deux places · Composition droite" },
  { label: "3 places", image: "trio", description: "Trois places · Une assise centrale supplémentaire" },
  { label: "3 places + méridienne", image: "trio-meridienne", description: "Trois places · Un espace pour allonger les jambes" },
  { label: "2 places + méridienne", image: "duo-meridienne", description: "Deux places · Une assise prolongée en méridienne" },
];

export function Configurator() {
  const [current, setCurrent] = useState(compositions[0]);
  return (
    <div className="product">
      <figure>
        <img src={'./media/unity-' + current.image + '.webp'} alt={'Canapé UNITY. ' + current.description} />
        <figcaption aria-live="polite">{current.description}</figcaption>
      </figure>
      <div className="controls" role="group" aria-label="Choisir une composition UNITY">
        {compositions.map(option => (
          <button key={option.image} type="button" aria-pressed={current === option} onClick={() => setCurrent(option)}>
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

const choices = [
  ["Format compact", "Pour un petit séjour, je privilégierais le compact. Je vérifierais l’espace nécessaire une fois le lit ouvert."],
  ["Coffre de rangement", "Pour un couchage régulier, le coffre peut libérer de la place. Je vérifierais son volume utile et sa facilité d’ouverture."],
];

export function ProductQuiz() {
  const [choice, setChoice] = useState(null);
  return (
    <div className="quiz">
      <div className="controls" role="group" aria-label="Choisir un bénéfice produit">
        {choices.map(([label, answer]) => (
          <button key={label} type="button" aria-pressed={choice === answer} onClick={() => setChoice(answer)}>{label}</button>
        ))}
      </div>
      <p aria-live="polite">{choice && choice + " Avant de trancher, je comparerais la marge et les conditions de commande."}</p>
    </div>
  );
}
