// Lista de projetos do portfólio webstudio
const projects = [
    {
        id: "peres-raw",
        title: "Peres Raw — Portfólio Fotográfico",
        category: "Web Fullstack",
        year: "2026",
        summary: "Website minimalista para fotógrafo e videógrafo com galeria editorial, filtros por categoria, compressão de imagens no navegador e painel admin com reordenação drag-and-drop.",
        tags: ["HTML", "Tailwind CSS", "JavaScript", "Supabase"],
        liveUrl: "https://andrelima56780-sketch.github.io/peres-raw/"
    }
];

let activeFilter = "Todos";

const filtersContainer = document.getElementById("techFilters");
const projectsGrid = document.getElementById("projectsGrid");
const projectCounter = document.getElementById("projectCounter");
const previewModal = document.getElementById("previewModal");
const previewFrame = document.getElementById("previewFrame");
const previewTitle = document.getElementById("previewTitle");
const previewSummary = document.getElementById("previewSummary");

// Abrir projeto dentro da modal do próprio site
function openPreviewModal(projectId) {
    const project = projects.find(item => item.id === projectId);
    if (!project || !previewModal || !previewFrame) return;

    previewTitle.textContent = project.title;
    previewSummary.textContent = project.summary;
    previewFrame.src = project.liveUrl;

    previewModal.classList.remove("hidden");
    previewModal.classList.add("flex");
    document.body.style.overflow = "hidden";
}

// Fechar modal de pré-visualização
function closePreviewModal() {
    if (!previewModal || !previewFrame) return;

    previewModal.classList.add("hidden");
    previewModal.classList.remove("flex");
    previewFrame.src = "";
    document.body.style.overflow = "";
}

// Fechar com a tecla ESC
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && previewModal && !previewModal.classList.contains("hidden")) {
        closePreviewModal();
    }
});

// Criar botões de filtro
function renderFilters() {
    if (!filtersContainer) return;
    const categories = ["Todos", ...new Set(projects.map(project => project.category))];

    filtersContainer.innerHTML = categories.map(cat => {
        const isActive = cat === activeFilter;
        const classes = isActive
            ? "bg-brand text-dark-bg font-semibold border-brand"
            : "bg-dark-card text-gray-300 border-dark-border hover:border-gray-500";

        return `
            <button type="button" onclick="setFilter('${cat}')"
                    class="px-4 py-1.5 rounded-lg text-xs border transition ${classes}">
                ${cat}
            </button>
        `;
    }).join("");
}

function setFilter(category) {
    activeFilter = category;
    renderFilters();
    renderProjects();
}

// Renderizar cartões de projetos (apenas com botão para abrir o site, sem GitHub)
function renderProjects() {
    if (!projectsGrid || !projectCounter) return;
    const filtered = activeFilter === "Todos"
        ? projects
        : projects.filter(p => p.category === activeFilter);

    projectCounter.textContent = `${filtered.length} ${filtered.length === 1 ? "Projeto" : "Projetos"}`;

    projectsGrid.innerHTML = filtered.map(project => `
        <article class="project-card bg-dark-card border border-dark-border rounded-2xl p-6 flex flex-col justify-between">
            <div>
                <div class="flex items-center justify-between text-xs font-mono text-gray-400 mb-3">
                    <span class="text-brand">${project.category}</span>
                    <span>${project.year}</span>
                </div>

                <h3 class="text-xl font-bold text-white mb-2">${project.title}</h3>
                <p class="text-gray-400 text-sm leading-relaxed mb-5">${project.summary}</p>

                <div class="flex flex-wrap gap-2 mb-6">
                    ${project.tags.map(tag => `
                        <span class="text-xs font-mono bg-dark-bg text-gray-300 border border-dark-border px-2.5 py-1 rounded-md">
                            ${tag}
                        </span>
                    `).join("")}
                </div>
            </div>

            <div class="pt-4 border-t border-dark-border flex items-center">
                <button type="button" onclick="openPreviewModal('${project.id}')"
                        class="w-full bg-brand hover:bg-brand-hover text-dark-bg text-xs font-semibold px-4 py-2.5 rounded-lg transition text-center">
                    Abrir Projeto no Site
                </button>
            </div>
        </article>
    `).join("");
}

// Inicializar
renderFilters();
renderProjects();