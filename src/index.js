import { home } from "./page-load.js";
import { menu } from "./menu.js";
import { about } from "./about.js";
import "./styles.css";

home();

let menuB = document.querySelector("#menu");
let homeB = document.querySelector("#home");
let aboutB = document.querySelector("#about");
let content = document.querySelector("#content");

menuB.addEventListener("click", () => {
    content.innerHTML = "";
    menu();
});
homeB.addEventListener("click", () => {
    content.innerHTML = "";
    home();
});
aboutB.addEventListener("click", () => {
    content.innerHTML = "";
    about();
});