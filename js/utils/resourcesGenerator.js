import { resources } from "../data/resources.js";

export function resourcesGenerator() {
    const tabsNav = document.getElementById("resources-tabs-nav");
    const tabsContent = document.getElementById("resources-tabs-content");
    if (!tabsNav || !tabsContent) return;

    tabsNav.innerHTML = "";
    tabsContent.innerHTML = "";

    resources.forEach((cat, index) => {
        const isFirst = index === 0;

        const tabBtn = document.createElement("button");
        tabBtn.className = `tab-btn ${isFirst ? "active" : ""}`;
        tabBtn.textContent = cat.category;
        tabBtn.dataset.target = `tab-content-${index}`;
        tabsNav.appendChild(tabBtn);

        const panel = document.createElement("div");
        panel.id = `tab-content-${index}`;
        panel.className = `tab-content ${isFirst ? "active" : ""}`;

        const itemsHTML = cat.items.map(
            (item) => `
            <article class="resource-card">
            <h3>${item.title}</h3>
            <p>${item.note}</p>
            <a class="resource-link" href="${item.url}" target="_blank" rel="noopener noreferrer">Visitar</a>
            </article>
            `
        ).join("");

    panel.innerHTML = `<div class="resources-grid">${itemsHTML}</div>`;
    tabsContent.appendChild(panel);
    });

    tabsNav.addEventListener("click", (e) => {
        if (!e.target.classList.contains("tab-btn")) return;

        document.querySelectorAll(".tab-btn").forEach((btn) => btn.classList.remove("active"));
        document.querySelectorAll(".tab-content").forEach((panel) => panel.classList.remove("active"));
        
        e.target.classList.add("active");
        const targetPanel = document.getElementById(e.target.dataset.target);
        if (targetPanel) {
            targetPanel.classList.add("active");
        }
    });
}   
