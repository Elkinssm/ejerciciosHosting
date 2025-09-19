const hostings = [
  {
    id: "hostinger",
    nombre: "Hostinger",
    caracteristicas: "Hosting compartido, VPS y cloud. hPanel propio.",
    ventajas: "Económico, buen soporte, fácil de usar.",
    desventajas: "Planes básicos limitados.",
    tipo: "Pago",
    info: "Hostinger ofrece planes desde 1 USD/mes. Soporta PHP, MySQL y tiene servidores en varios países.",
    link: "https://www.hostinger.com/",
  },
  {
    id: "bluehost",
    nombre: "Bluehost",
    caracteristicas: "Hosting compartido, VPS, WordPress optimizado.",
    ventajas: "Recomendado por WordPress.org, seguridad sólida.",
    desventajas: "Costos más altos al renovar.",
    tipo: "Pago",
    info: "Bluehost es muy popular entre usuarios de WordPress. Ofrece instalación en un clic y CDN integrado.",
    link: "https://www.bluehost.com/",
  },
  {
    id: "siteground",
    nombre: "SiteGround",
    caracteristicas: "Hosting administrado, optimizado para WordPress.",
    ventajas: "Alta velocidad, soporte técnico excelente.",
    desventajas: "Precio más elevado que competidores.",
    tipo: "Pago",
    info: "SiteGround usa Google Cloud para su infraestructura, ofreciendo seguridad y rendimiento premium.",
    link: "https://www.siteground.com/",
  },
  {
    id: "render",
    nombre: "Render",
    caracteristicas: "Plataforma moderna para apps y sitios estáticos.",
    ventajas: "Sencillo, despliegue con GitHub, SSL gratis.",
    desventajas: "Requiere cuenta y GitHub para integración.",
    tipo: "Gratis/Pago",
    info: "Render permite desplegar fácilmente sitios estáticos y aplicaciones, con integración continua desde GitHub y certificados SSL gratuitos.",
    link: "https://render.com",
  },
  {
    id: "000webhost",
    nombre: "000WebHost",
    caracteristicas: "Hosting gratuito, 1GB, PHP y MySQL.",
    ventajas: "Muy fácil de usar, panel simple.",
    desventajas: "Límites de espacio y rendimiento.",
    tipo: "Gratis",
    info: "000WebHost es una opción de aprendizaje para estudiantes. Incluye un constructor básico de sitios.",
    link: "https://www.000webhost.com/",
  },
  {
    id: "githubpages",
    nombre: "GitHub Pages",
    caracteristicas: "Despliegue gratuito de sitios estáticos (HTML, CSS, JS).",
    ventajas:
      "Muy confiable, integración directa con GitHub, ideal para proyectos educativos.",
    desventajas: "No soporta bases de datos ni backend.",
    tipo: "Gratis",
    info: "GitHub Pages permite publicar sitios estáticos directamente desde un repositorio. Ideal para portfolios, páginas informativas o proyectos académicos.",
    link: "https://pages.github.com/",
  },
];

const hostingBody = document.getElementById("hostingBody");
const infoModal = document.getElementById("infoModal");
const modalTitle = document.getElementById("modalTitle");
const modalContent = document.getElementById("modalContent");
const modalLink = document.getElementById("modalLink");
const closeModal = document.getElementById("closeModal");

function renderTable() {
  hostingBody.innerHTML = "";
  hostings.forEach((hosting) => {
    const row = document.createElement("tr");
    row.className = "hover:bg-blue-100  transition cursor-pointer";
    row.innerHTML = `
      <td class="p-3 border font-bold">${hosting.nombre}</td>
      <td class="p-3 border">${hosting.caracteristicas}</td>
      <td class="p-3 border">${hosting.ventajas}</td>
      <td class="p-3 border">${hosting.desventajas}</td>
      <td class="p-3 border">${hosting.tipo}</td>
      <td class="p-3 border">
        <button onclick="showInfo('${hosting.id}')" class="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600">Más info</button>
      </td>
    `;
    row.addEventListener("click", () => showInfo(hosting.id));
    hostingBody.appendChild(row);
  });
}

renderTable();

function showInfo(id) {
  const hosting = hostings.find((item) => item.id === id);
  modalTitle.textContent = hosting.nombre;
  modalContent.textContent = hosting.info;
  modalLink.href = hosting.link;
  infoModal.classList.remove("hidden");
}

closeModal.addEventListener("click", () => {
  infoModal.classList.add("hidden");
});

infoModal.addEventListener("click", (event) => {
  if (event.target === infoModal) {
    infoModal.classList.add("hidden");
  }
});
