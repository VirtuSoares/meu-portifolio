"use strict";

// Array central dos projetos: altere títulos, imagens e links apenas neste bloco.
const PROJECTS = [
  {
    id: "manual-sobrevivencia",
    title: "Manual de Sobrevivência · Universidade CEUMA",
    category: "Desafios TechX",
    status: "Em desenvolvimento",
    tags: ["Vite", "TypeScript", "SVG Interativo", "Plus Codes", "Geolocalização API", "Design Mobile-First"],
    summary: "Projeto institucional vencedor de concurso de inovação do CEUMA assumido como desafio real na turma TechX para resolver a localização indoor e orientação de alunos no campus.",
    detail: "O projeto ajuda estudantes a se orientarem dentro do campus por meio de uma experiência mobile focada em localizar setores e facilitar a rotina acadêmica.",
    cover: "assets/projetos/manual-sobrevivencia/tela-inicial.png",
    frame: "mobile",
    images: [
      { label: "Tela 1", src: "assets/projetos/manual-sobrevivencia/tela-inicial.png" },
      { label: "Tela 2", src: "assets/projetos/manual-sobrevivencia/tela-2.png" }
    ],
    actionType: "private"
  },
  {
    id: "i-love-rh",
    title: "I Love RH · Automação de Processos CEUMA",
    category: "Web & Projetos Internos",
    status: "Em desenvolvimento",
    tags: ["Figma", "UI/UX Design", "Prototipação", "Automação de Processos", "Projeto Interno Corporativo"],
    summary: "Evolução do portal interno de Recursos Humanos do CEUMA com foco em interface dinâmica e geração automatizada em lote de QR Codes.",
    detail: "Atuando como Jovem Aprendiz no RH do CEUMA, identifiquei gargalos manuais entre planilhas, a geração de QR Codes e a montagem no Word para impressão. Redesenhei a nova versão do sistema no Figma, com foco em interface dinâmica e geração automatizada em lote.",
    cover: "assets/projetos/i-love-rh/login.png",
    frame: "browser",
    images: [
      { label: "Tela de Login", src: "assets/projetos/i-love-rh/login.png", type: "desktop" },
      { label: "Tela Inicial", src: "assets/projetos/i-love-rh/tela-inicial.png", type: "desktop" }
    ],
    actionType: "figma",
    figmaUrl: "https://www.figma.com/proto/whJ4t4F97QMDcmzEmMEZqm/Sem-t%C3%ADtulo?node-id=1-2&p=f&t=ZpoRRFP602qpEIRK-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A2"
  },
  {
    id: "pokedex",
    title: "Pokédex Interativa",
    category: "Web & Projetos Internos",
    status: "Concluído",
    tags: ["React", "Vite", "PokéAPI", "Responsivo"],
    summary: "Aplicação web responsiva (mobile e desktop) que consome a PokéAPI em tempo real com busca instantânea e filtros por tipo.",
    detail: "A Pokédex entrega uma experiência rápida para pesquisar e filtrar Pokémon, com interface adaptada para celular e computador.",
    cover: "assets/projetos/pokedex/desktop.png",
    frame: "selector",
    images: [
      { label: "Celular", src: "assets/projetos/pokedex/mobile.png", type: "mobile" },
      { label: "Computador", src: "assets/projetos/pokedex/desktop.png", type: "desktop" }
    ],
    actionType: "pokedex"
  },
  {
    id: "n8n",
    title: "Fluxos de Automação & Agentes de IA (n8n)",
    category: "Automação & IA",
    status: "Concluído",
    tags: ["n8n", "IA Generativa", "Mentoria Prof. Efrem"],
    summary: "Workflows inteligentes desenvolvidos durante mentoria prática com o professor Efrem (referência sul-americana em IA e Full Stack), incluindo OCR de recibos para Google Sheets, análise multi-agente e validação KYC.",
    detail: "Os fluxos conectam IA, APIs e ferramentas corporativas para automatizar leitura documental, análise de dados e validação de processos com supervisão humana.",
    cover: "assets/projetos/n8n-automacoes/tela-inicial.jpg",
    frame: "browser",
    images: [
      { label: "Computador", src: "assets/projetos/n8n-automacoes/tela-inicial.jpg", type: "desktop" }
    ],
    actionType: "linkedin",
    linkedinUrl: "https://lnkd.in/p/dZWihWen"
  },
  {
    id: "grupo-sp",
    title: "Grupo SP · Plataforma de Locação & Coworking",
    category: "Desafios TechX",
    status: "Concluído",
    tags: ["Desafio TechX", "Figma", "UI/UX Design", "Prototipação", "Sistema de Recomendação"],
    summary: "Protótipo UI/UX criado no Figma para um desafio real da turma TechX, conectando clientes aos espaços corporativos do Grupo São Paulo com busca interativa e vitrine de locais populares.",
    detail: "Desenvolvido para dar presença digital aos espaços de locação do Grupo São Paulo, o protótipo apresenta uma barra de pesquisa interativa por tipo de ambiente (como auditórios e salas), vitrine dos locais mais populares e seção institucional (Quem Somos). A arquitetura foi projetada para evoluir com persistência do perfil do visitante em banco de dados, cruzando buscas e preferências para destacar os espaços mais recomendados logo na navegação.",
    cover: "assets/projetos/grupo-sp/tela-inicial.png",
    frame: "browser",
    images: [
      { label: "Tela Inicial", src: "assets/projetos/grupo-sp/tela-inicial.png", type: "desktop" }
    ],
    actionType: "figma",
    figmaUrl: "https://www.figma.com/proto/XPXZYOfuJJPChr3DevKPZ0/Grupo-SP?node-id=53-462&p=f&t=68BpJFVdlvQdeL4n-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=53%3A462"
  },
];

// Array central dos certificados: atualize aqui instituição, carga horária, descrição ou imagem.
const CERTIFICATES = [
  {
    id: "ml-dev-techx",
    title: "Machine Learning Dev · TechX",
    category: "CEUMA & TechX",
    institution: "Universidade CEUMA · Oxygeni HUB",
    hours: "400 horas · Jul/2026",
    badge: "400h · Machine Learning",
    description: "Formação intensiva em desenvolvimento de soluções com Machine Learning, ciência de dados e engenharia de software aplicada pelo programa TechX / Oxygeni HUB.",
    image: "assets/certificados/certificado-1.png"
  },
  {
    id: "bootcamp-stackup",
    title: "Bootcamp StackUp · Cursos TechX",
    category: "CEUMA & TechX",
    institution: "Universidade CEUMA · TechX",
    hours: "20 horas",
    badge: "20h · Full Stack",
    description: "Imersão prática com conteúdos de desenvolvimento Front-end e Back-end e entrega de projeto final.",
    image: "assets/certificados/certificado-2.png"
  },
  {
    id: "maratona-python",
    title: "Maratona de Programação de Python",
    category: "CEUMA & TechX",
    institution: "Universidade CEUMA",
    hours: "4 horas",
    badge: "4h · Python",
    description: "Resolução de desafios práticos de lógica de programação e algoritmos utilizando Python.",
    image: "assets/certificados/certificado-3.png"
  },
  {
    id: "coursera-html-css-js",
    title: "Introduction to HTML, CSS, & JavaScript",
    category: "Coursera",
    institution: "IBM · Coursera",
    hours: "Set/2026",
    badge: "IBM · Front-End",
    description: "Fundamentos de desenvolvimento front-end, estruturação semântica, estilização responsiva e interatividade na web.",
    image: "assets/certificados/certificado-4.png"
  },
  {
    id: "coursera-js-basics",
    title: "JavaScript Basics",
    category: "Coursera",
    institution: "UC Davis · Coursera",
    hours: "Set/2026",
    badge: "UC Davis · JS",
    description: "Lógica de programação em JavaScript, manipulação do DOM, funções e controle de fluxo para aplicações web.",
    image: "assets/certificados/certificado-5.png"
  },
  {
    id: "coursera-sql",
    title: "Introduction to SQL and Relational Databases",
    category: "Coursera",
    institution: "Universitat Politècnica de València · Coursera",
    hours: "Out/2026",
    badge: "UPV · SQL",
    description: "Modelagem relacional, consultas SQL, filtragem, junções e estruturação de bancos de dados.",
    image: "assets/certificados/certificado-6.png"
  },
  {
    id: "coursera-figma",
    title: "Create High-Fidelity Designs and Prototypes in Figma",
    category: "Coursera",
    institution: "Google · Coursera",
    hours: "Set/2026",
    badge: "Google · Figma",
    description: "Criação de interfaces de alta fidelidade, componentes reutilizáveis e protótipos navegáveis no Figma.",
    image: "assets/certificados/certificado-7.png"
  },
  {
    id: "coursera-n8n",
    title: "Build Intelligent Agents Using DeepSeek & n8n",
    category: "Coursera",
    institution: "Board Infinity · Coursera",
    hours: "Mai/2026",
    badge: "n8n · Agentes IA",
    description: "Construção de agentes inteligentes e workflows automatizados integrando modelos de linguagem e n8n.",
    image: "assets/certificados/certificado-8.png"
  },
  {
    id: "coursera-ml",
    title: "The Nuts and Bolts of Machine Learning",
    category: "Coursera",
    institution: "Google · Coursera",
    hours: "Abr/2026",
    badge: "Google · ML",
    description: "Fundamentos de aprendizado de máquina, preparação de dados, treinamento e avaliação de modelos.",
    image: "assets/certificados/certificado-9.png"
  },

];

const root = document.documentElement;
const themeToggle = document.querySelector("#theme-toggle");
const themeIcon = themeToggle.querySelector(".theme-icon");
const projectsGrid = document.querySelector("#projects-grid");
const certificatesGrid = document.querySelector("#certificates-grid");
const modal = document.querySelector("#project-modal");
const modalImage = document.querySelector("#modal-image");
const modalTitle = document.querySelector("#modal-title");
const modalContext = document.querySelector("#modal-context");
const modalBadges = document.querySelector("#modal-badges");
const modalSummary = document.querySelector("#modal-summary");
const modalTags = document.querySelector("#modal-tags");
const modalActions = document.querySelector("#modal-actions");
const mockupControls = document.querySelector("#mockup-controls");
const phoneShell = document.querySelector("#phone-shell");
let lastFocusedElement = null;

// Cria um SVG elegante em base64 para substituir uma imagem que ainda não existe.
// Assim, o portfólio nunca apresenta ícone de imagem quebrada.
function createFallbackImage(fileName, initials = "") {
  const safeName = String(fileName).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const icon = initials
    ? `<text x="50%" y="42%" fill="#f4f4f5" font-size="58" font-family="Arial" font-weight="700" text-anchor="middle">${initials}</text>`
    : `<rect x="202" y="70" width="96" height="96" rx="24" fill="#8b5cf6" fill-opacity=".28" stroke="#a855f7" stroke-width="4"/>
       <path d="M226 142h48M250 118v48" stroke="#f4f4f5" stroke-width="8" stroke-linecap="round"/>`;

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="500" height="300" viewBox="0 0 500 300">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop stop-color="#241052"/>
          <stop offset=".55" stop-color="#121218"/>
          <stop offset="1" stop-color="#09090b"/>
        </linearGradient>
      </defs>
      <rect width="500" height="300" rx="18" fill="url(#g)"/>
      ${icon}
      <text x="250" y="220" fill="#d4d4d8" font-size="15" font-family="Arial" font-weight="700" text-anchor="middle">Salvar print em:</text>
      <text x="250" y="248" fill="#a1a1aa" font-size="13" font-family="Arial" text-anchor="middle">${safeName}</text>
    </svg>`;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function applyImageFallbacks(scope = document) {
  scope.querySelectorAll("img").forEach((image) => {
    image.addEventListener("error", () => {
      if (image.dataset.fallbackApplied === "true") return;
      image.dataset.fallbackApplied = "true";
      image.src = createFallbackImage(
        image.dataset.fallbackName || image.getAttribute("src") || "arquivo não informado",
        image.dataset.fallbackInitials || ""
      );
    });

    // Dispara o tratamento também quando o src já falhou antes do listener.
    if (image.complete && image.naturalWidth === 0) {
      image.dispatchEvent(new Event("error"));
    }
  });
}

function getStatusClass(status) {
  return status === "Concluído" ? "completed" : "development";
}

function renderProjects(filter = "Todos") {
  const visibleProjects = filter === "Todos"
    ? PROJECTS
    : PROJECTS.filter((project) => project.category === filter);

  projectsGrid.innerHTML = visibleProjects.map((project) => `
    <article class="project-card">
      <div class="project-cover">
        <img
          src="${project.cover}"
          alt="Capa do projeto ${project.title}"
          data-fallback-name="${project.cover}"
        >
        <span class="status-badge ${getStatusClass(project.status)}">${project.status}</span>
      </div>
      <div class="project-body">
        <span class="context-tag">${project.category}</span>
        <h3>${project.title}</h3>
        <p class="project-summary">${project.summary}</p>
        <div class="project-tags">
          ${project.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
        </div>
        <div class="project-actions">
          <button class="card-button" type="button" data-open-project="${project.id}">Ver mais</button>
        </div>
      </div>
    </article>
  `).join("");

  applyImageFallbacks(projectsGrid);
  projectsGrid.querySelectorAll("[data-open-project]").forEach((button) => {
    button.addEventListener("click", () => openProject(button.dataset.openProject));
  });
}

function openProject(projectId) {
  const project = PROJECTS.find((item) => item.id === projectId);
  if (!project) return;

  lastFocusedElement = document.activeElement;
  modalTitle.textContent = project.title;
  modalContext.textContent = project.category;
  modalSummary.textContent = project.detail;

  modalBadges.innerHTML = `
    <span class="status-badge ${getStatusClass(project.status)}">${project.status}</span>
    <span class="context-badge">${project.category}</span>
  `;

  modalTags.innerHTML = project.tags
    .map((tag) => `<span class="tag">${tag}</span>`)
    .join("");

  renderMockup(project);
  renderModalActions(project);

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  modal.querySelector(".modal-close").focus();
}

function renderMockup(project) {
  const showControls = project.images.length > 1;
  mockupControls.innerHTML = showControls
    ? project.images.map((image, index) => `
      <button
        class="mockup-control ${index === 0 ? "active" : ""}"
        type="button"
        data-image-index="${index}"
      >${image.label}</button>
    `).join("")
    : "";
  phoneShell.classList.remove("certificate-document");
  phoneShell.classList.toggle("desktop-browser", project.frame === "browser");
  phoneShell.classList.toggle("desktop", project.images[0]?.type === "desktop");
  phoneShell.classList.toggle("phone", project.frame === "mobile");
  setModalImage(project.images[0], project);

  mockupControls.querySelectorAll("[data-image-index]").forEach((button) => {
    button.addEventListener("click", () => {
      mockupControls.querySelectorAll(".mockup-control").forEach((control) => {
        control.classList.remove("active");
      });
      button.classList.add("active");
      const image = project.images[Number(button.dataset.imageIndex)];
      phoneShell.classList.toggle("desktop", image.type === "desktop");
      phoneShell.classList.toggle("desktop-browser", project.frame === "browser");
      phoneShell.classList.toggle("phone", project.frame === "mobile");
      setModalImage(image, project);
    });
  });
}

function setModalImage(image, project) {
  modalImage.dataset.fallbackApplied = "";
  modalImage.dataset.fallbackName = image.src;
  modalImage.alt = `Mockup de ${project.title}: ${image.label}`;
  modalImage.src = image.src;
  applyImageFallbacks(modalImage.parentElement);
}

function renderModalActions(project) {
  if (project.actionType === "private") {
    modalActions.innerHTML = '<span class="private-badge">Repositório Privado (Projeto Acadêmico)</span>';
  } else if (project.actionType === "internal") {
    modalActions.innerHTML = `
      <span class="private-badge">Projeto Interno Corporativo · Protótipo no Figma</span>
    `;
  } else if (project.actionType === "pokedex") {
    modalActions.innerHTML = `
      <a class="button button-primary" href="https://pokedex-react-deploy-seven.vercel.app/" target="_blank" rel="noopener noreferrer">Ver App (Vercel)</a>
      <a class="button button-secondary" href="https://github.com/VirtuSoares/pokedex-react-deploy" target="_blank" rel="noopener noreferrer">Código no GitHub</a>
    `;
  } else if (project.actionType === "linkedin") {
    modalActions.innerHTML = `
      <a class="button button-primary" href="${project.linkedinUrl}" target="_blank" rel="noopener noreferrer">Ver Demonstração no LinkedIn</a>
    `;
  } else if (project.actionType === "figma") {
    modalActions.innerHTML = `
      <a class="button button-primary" href="${project.figmaUrl}" target="_blank" rel="noopener noreferrer">Ver Projeto no Figma</a>
    `;
  } else if (project.actionType === "grupo-sp") {
    modalActions.innerHTML = `
      <span class="private-badge">Desafio TechX · Protótipo UI/UX (Figma)</span>
    `;
  }
}

function renderCertificates(filter = "Todos") {
  const visibleCertificates = filter === "Todos"
    ? CERTIFICATES
    : CERTIFICATES.filter((certificate) => certificate.category === filter);

  certificatesGrid.innerHTML = visibleCertificates.map((certificate) => `
    <article class="certificate-card">
      <div class="certificate-meta">
        <span class="certificate-badge">${certificate.badge}</span>
        <span class="certificate-hours">${certificate.hours}</span>
      </div>
      <h3>${certificate.title}</h3>
      <p class="certificate-institution">${certificate.institution}</p>
      <p class="certificate-description">${certificate.description}</p>
      <button class="card-button certificate-button" type="button" data-open-certificate="${certificate.id}">
        Ver Certificado
      </button>
    </article>
  `).join("");

  certificatesGrid.querySelectorAll("[data-open-certificate]").forEach((button) => {
    button.addEventListener("click", () => openCertificate(button.dataset.openCertificate));
  });
}

function openCertificate(certificateId) {
  const certificate = CERTIFICATES.find((item) => item.id === certificateId);
  if (!certificate) return;

  lastFocusedElement = document.activeElement;
  modalTitle.textContent = certificate.title;
  modalContext.textContent = "Certificado & Qualificação";
  modalSummary.textContent = certificate.description;
  modalBadges.innerHTML = `
    <span class="context-badge">${certificate.institution}</span>
    <span class="context-badge">${certificate.hours}</span>
  `;
  modalTags.innerHTML = `
    <span class="tag">${certificate.badge}</span>
  `;
  modalActions.innerHTML = '<span class="private-badge">Certificação Concluída</span>';

  mockupControls.innerHTML = "";
  phoneShell.className = "phone-shell certificate-document";
  modalImage.dataset.fallbackApplied = "";
  modalImage.dataset.fallbackName = certificate.image;
  modalImage.alt = `Certificado: ${certificate.title}`;
  modalImage.src = certificate.image;
  applyImageFallbacks(modalImage.parentElement);

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  modal.querySelector(".modal-close").focus();
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  if (lastFocusedElement) lastFocusedElement.focus();
}

document.querySelectorAll("[data-close-modal]").forEach((element) => {
  element.addEventListener("click", closeModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("open")) closeModal();

  if (event.key === "Tab" && modal.classList.contains("open")) {
    const focusable = modal.querySelectorAll("button, a[href]");
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});

document.querySelectorAll("[data-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-filter]").forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-pressed", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");
    renderProjects(button.dataset.filter);
  });
});

document.querySelectorAll("[data-cert-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-cert-filter]").forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-pressed", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");
    renderCertificates(button.dataset.certFilter);
  });
});

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  const isDark = theme === "dark";
  themeIcon.textContent = isDark ? "☾" : "☀";
  themeToggle.setAttribute("aria-label", isDark ? "Ativar modo claro" : "Ativar modo escuro");
  localStorage.setItem("portfolio-theme", theme);
}

const savedTheme = localStorage.getItem("portfolio-theme");
applyTheme(savedTheme === "light" ? "light" : "dark");

themeToggle.addEventListener("click", () => {
  applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
});

const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

const observedSections = document.querySelectorAll("main section[id]");
const navObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.querySelectorAll("a").forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
    });
  });
}, { rootMargin: "-35% 0px -55% 0px" });

observedSections.forEach((section) => navObserver.observe(section));

document.querySelector("#current-year").textContent = new Date().getFullYear();
renderProjects();
renderCertificates();
applyImageFallbacks();
