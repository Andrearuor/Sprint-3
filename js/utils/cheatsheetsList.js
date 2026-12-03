import { cheatsheets } from "../data/cheatsheets.js";

export function cheatsheetsList() {
    const container = document.getElementById("cheatsheets-grid");
    if(!container) return;

    container.innerHTML = cheatsheets.map(
        (item) => `
        <a href="${item.link}" class="cheatsheet-card">
        <img src= "${item.icon}" alt="${item.name} icon" class="cheatsheet-icon"/>
        <h3>${item.name}</h3>
        </a>
        `
    )
    .join("");
}