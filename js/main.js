
//import templates y demas funciones

import { header, footer } from './templates/template.js';
import skillsList from './utils/skillsList.js';
import menu from './utils/menu.js';
import darkMode from './utils/darkMode.js';
import { cheatsheetsList } from './utils/cheatsheetsList.js';
import { resourcesGenerator } from "./utils/resourcesGenerator.js";

//import header y footer

document.getElementById('header').innerHTML = header;
document.getElementById('footer').innerHTML = footer;


 



menu();
darkMode();
skillsList();
cheatsheetsList();
resourcesGenerator();
