
//import templates y demas funciones

import { header, footer } from './templates/template.js';
import skillsList from './utils/skillsList.js';
import menu from './utils/menu.js';
import darkMode from './utils/darkMode.js';
import { cheatsheetsList } from './utils/cheatsheetsList.js';
import { resourcesGenerator } from "./utils/resourcesGenerator.js";
import { initWeather } from './utils/weather.js';

document.addEventListener ("DOMContentLoaded", () => {
    const headerElement = document.getElementById('header');
    const footerElement = document.getElementById('footer');
    if (headerElement) headerElement.innerHTML = header;
    if (footerElement) footerElement.innerHTML = footer;
    
    menu();
    darkMode();
    skillsList();
    cheatsheetsList();
    resourcesGenerator();
    initWeather();
});



 



