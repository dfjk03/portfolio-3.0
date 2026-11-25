import React from "react";
import ReactDOM from "react-dom";
import { Configurator, ProductQuiz } from "./App";

ReactDOM.render(<Configurator />, document.getElementById("config"));
ReactDOM.render(<ProductQuiz />, document.getElementById("quiz"));

// Keep bookmarks from the previous hash-router site usable.
const previousRoutes = { "#/": "contenu", "#/about": "parcours", "#/project": "projets", "#/resume": "cv" };
function restoreBookmark() {
  const section = previousRoutes[window.location.hash];
  if (section) {
    window.history.replaceState(null, "", "#" + section);
    document.getElementById(section).scrollIntoView();
  }
}
restoreBookmark();
window.addEventListener("hashchange", restoreBookmark);
