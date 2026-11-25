import React from "react";
import { Configurator, ProductQuiz } from "./ProductTools";
import "./ProductCases.css";

export default function ProductCases() {
  return (
    <section className="product-cases project-card-view" aria-label="Études de cas Conforama">
      <h2 className="blue">Mon travail sur l’offre web Conforama</h2>
      <details><summary>Choisir une référence pour la gamme</summary>
        <p>Pour un modèle proposé en trois coloris, j’ai demandé le prix d’achat, le volume transporté et le minimum de commande. Ces données m’aident à évaluer la place que chaque déclinaison mérite dans la gamme.</p>
        <p><strong>À vous de choisir.</strong> Dans cette simulation, une seule référence peut entrer dans l’assortiment. Quel bénéfice privilégieriez-vous pour un petit séjour ?</p><ProductQuiz />
      </details>
      <details><summary>UNITY · Montrer les quatre compositions</summary>
        <p>Les modules sont vendus séparément. J’ai réuni quatre configurations pour aider le client à visualiser son canapé avant de choisir.</p><Configurator />
      </details>
      <details><summary>Du colis au salon · Clarifier la fiche produit</summary>
        <p>La mention « livré compressé » laissait une question ouverte. Pour la référence 123146, le visuel précise les étapes du déballage et le délai de reprise de forme de 72 heures.</p>
        <img loading="lazy" src="./media/deballage.webp" alt="Les trois étapes, du déballage à la reprise de forme du canapé" />
      </details>
      <details><summary>Benchmark · Comparer prix et couchage</summary>
        <p>Relevé du 6 octobre 2026 en vente directe. Pour un canapé d’angle convertible, le nombre de places annoncé ne suffit pas à comparer les usages.</p>
        <ul><li>Sweeek Smile · 3 places · 359,99 €.</li><li>Best Mobilier Cyrus · 4 places · 499,99 € · couchage de 115 × 190 cm.</li><li>Homifab Livia · 4 places · 839,99 € · couchage de 137 × 196 cm.</li></ul>
        <p>À nombre de places égal, le couchage du Livia est 22 cm plus large que celui du Cyrus.</p>
      </details>
      <details><summary>Lire les ventes et étudier la valeur perçue</summary>
        <p>Avant d’élargir une gamme, je rapproche les ventes par référence, la marge et le poids de la publicité.</p>
        <p><strong>Piste de mémoire à SKEMA.</strong> Comment les arbitrages de prix d’achat se traduisent-ils dans la valeur perçue ? J’envisage de comparer deux fiches au même prix de vente en faisant varier un attribut.</p>
      </details>
    </section>
  );
}
