const PROJECTS = [
    {
        title: "Peres Raw — Portfólio Fotográfico",
        description: "Website minimalista para fotógrafo e videógrafo com galeria editorial, filtros por categoria, compressão de imagens no navegador e painel admin com reordenação drag-and-drop.",
        category: "Web Fullstack",
        tags: ["HTML", "Tailwind CSS", "JavaScript", "Supabase"],
        liveUrl: "https://andrelima56780-sketch.github.io/peres-raw/",
        repoUrl: "https://github.com/andrelima56780-sketch/peres-raw",
        year: "2026"
    }
];

let activeCategory = "Todos";

function getCategories() {
    const categories = new Set(["Todos"]);
    PROJECTS.forEach(project => categories.add(project.category));
    return Array.from(categories);
}

function renderFilters() {
    const filtersContainer = document.getElementById("techFilters");
    const categories = getCategories();
    filtersContainer.innerHTML = "";

    categories.forEach(category => {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = category;
        const isActive = activeCategory === category;

        button.className = isActive
            ? "px-4 py-2 rounded-lg text-xs font-semibold bg-brand text-dark-bg transition"
            : "px-4 py-2 rounded-lg text-xs font-medium bg-dark-card text-gray-400 hover:text-white border border-dark-border transition";

        button.onclick = () => {
            activeCategory = category;
            renderFilters();
            renderProjects();
        };

        filtersContainer.appendChild(button);
    });
}

function renderProjects() {
    const grid = document.getElementById("projectsGrid");
    const counter = document.getElementById("projectCounter");

    const filtered = activeCategory === "Todos"
        ? PROJECTS
        : PROJECTS.filter(p => p.category === activeCategory);

    counter.textContent = `${filtered.length} ${filtered.length === 1 ? "Projeto" : "Projetos"}`;
    grid.innerHTML = "";

    filtered.forEach(project => {
        const card = document.createElement("article");
        card.className = "project-card bg-dark-card border border-dark-border hover:border-brand/50 rounded-2xl p-6 flex flex-col justify-between";

        const tagsHtml = project.tags
            .map(tag => `<span class="font-mono text-[11px] bg-dark-bg text-gray-300 border border-dark-border px-2.5 py-1 rounded-md">${tag}</span>`)
            .join("");

        const liveLinkHtml = project.liveUrl && project.liveUrl !== "#"
            ? `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="text-xs font-semibold text-dark-bg bg-brand hover:bg-brand-hover px-3.5 py-2 rounded-lg transition">Ver Site ↗</a>`
            : "";

        card.innerHTML = `
            <div>
                <div class="flex justify-between items-center mb-3">
                    <span class="font-mono text-xs text-brand">${project.category}</span>
                    <span class="font-mono text-xs text-gray-500">${project.year}</span>
                </div>
                <h3 class="text-lg font-bold text-white mb-2">${project.title}</h3>
                <p class="text-gray-400 text-sm leading-relaxed mb-5">${project.description}</p>
            </div>

            <div>
                <div class="flex flex-wrap gap-1.5 mb-5">
                    ${tagsHtml}
                </div>
                <div class="flex items-center gap-3 pt-4 border-t border-dark-border">
                    ${liveLinkHtml}
                    <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="text-xs font-medium text-gray-300 hover:text-white transition">
                        Código no GitHub →
                    </a>
                </div>
            </div>
        `;

        grid.appendChild(card);
    });
}

renderFilters();
renderProjects();