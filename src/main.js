
import "./style.css";

import { Navbar, initNavbar } from "./components/Navbar.js";
import { Hero, initHero } from "./components/Hero.js";
import { Intro } from "./components/Intro.js";
import { Portfolio, initPortfolioLightbox } from "./components/Portfolio.js";
import { Films } from "./components/Films.js";
import { About } from "./components/About.js";
import { Services } from "./components/Services.js";
import { Packages } from "./components/Packages.js";
import { Contact } from "./components/Contact.js";
import { Footer } from "./components/Footer.js";

const app = document.querySelector("#app");

app.innerHTML = `
  ${Navbar()}
  <main>
    ${Hero()}
    ${Intro()}
    ${Portfolio()}
    ${Films()}
    ${About()}
    ${Services()}
    ${Packages()}
    ${Contact()}
    ${Footer()}
  </main>
`;

initNavbar();
initHero();
initPortfolioLightbox();
