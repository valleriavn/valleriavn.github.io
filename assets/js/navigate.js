function isMobile() {
  return window.innerWidth <= 992;
}

function scrollToTop() {
  if (isMobile()) {
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";
    window.scrollTo({ top: 0, behavior });
  } else {
    const mainContent = document.getElementById("maincontent");
    if (mainContent) mainContent.scrollTo({ top: 0, behavior: "auto" });
  }
}

function setScrollable(enable) {
  const mainContent = document.getElementById("maincontent");
  if (!mainContent) return;

  mainContent.style.overflowY = isMobile() ? "visible" : "auto";
}

function watchImage(image) {
  const revealImage = () => image.classList.add("is-loaded");
  const showFallback = () => {
    if (image.dataset.fallbackApplied) {
      revealImage();
      return;
    }

    image.dataset.fallbackApplied = "true";
    const title = image.alt.replace(/[&<>"']/g, (character) => {
      const entities = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&apos;",
      };
      return entities[character];
    });
    const placeholder = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200"><rect width="300" height="200" fill="#F2E8DA"/><text x="150" y="100" font-family="Arial" font-size="16" text-anchor="middle" fill="#3B2418">${title}</text></svg>`;
    image.src = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(placeholder)}`;
  };

  image.addEventListener("load", revealImage);
  image.addEventListener("error", showFallback);

  if (image.complete) {
    if (image.naturalWidth) {
      revealImage();
    } else {
      showFallback();
    }
  }
}

function loadPage(page) {
  const maincontent = document.getElementById("maincontent");
  const navLinks = document.querySelectorAll(".nav-link");

  navLinks.forEach((link) => {
    link.classList.remove("active");
    link.removeAttribute("aria-current");
    if (link.getAttribute("href") === `#${page}`) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });

  setScrollable(true);

  let content = "";
  switch (page) {
    case "about":
      content = `<div class="page-content about-page">
        <div class="about-layout">
          <section class="about-copy">
            <h1 class="about-title">I build for the <span class="highlight">web and mobile.</span></h1>
            <p class="about-intro">I’m an Information Technology student at the Polytechnic University of the Philippines, exploring software development, machine learning, and systems design.</p>
            <div class="action-buttons">
              <button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#resumeViewModal">
                <i class="fas fa-file-alt" aria-hidden="true"></i>View Resume
              </button>
              <a href="#projects" class="btn btn-outline" onclick="loadPage('projects'); return false;">
                <i class="fas fa-arrow-right" aria-hidden="true"></i>Explore projects
              </a>
            </div>
          </section>
        </div>
      </div>`;
      break;
    case "projects":
      content = `<div class="page-content projects-page">
        <div class="section-heading">
          <h1 class="section-title">A few things I've <span class="highlight">built.</span></h1>
          <p class="section-description">A selection of projects where I've put ideas into practice and grown my skills in web development.</p>
        </div>
        <div class="projects-grid" id="projects-container"></div>
      </div>`;
      break;
    case "skills":
      content = `<div class="page-content skills-page">
        <div class="section-heading">
          <h1 class="section-title">Tools for turning ideas <span class="highlight">into reality.</span></h1>
          <p class="section-description">The technologies and tools I use to explore, build, and bring digital ideas to life.</p>
        </div>
        <div class="skills-grid">
          <div class="skill-category">
            <h3><i class="fas fa-code skill-icon"></i>Web Development</h3>
            <div class="skill-items">
              <span class="skill-item">HTML</span>
              <span class="skill-item">CSS</span>
              <span class="skill-item">Bootstrap</span>
              <span class="skill-item">PHP</span>
            </div>
          </div>
          <div class="skill-category">
            <h3><i class="fas fa-mobile-screen-button skill-icon"></i>Mobile App Development</h3>
            <div class="skill-items">
              <span class="skill-item">Android</span>
              <span class="skill-item">Kotlin</span>
            </div>
          </div>
          <div class="skill-category">
            <h3><i class="fas fa-database skill-icon"></i>Database Management</h3>
            <div class="skill-items">
              <span class="skill-item">MySQL</span>
              <span class="skill-item">SQLite</span>
              <span class="skill-item">Supabase</span>
            </div>
          </div>
          <div class="skill-category">
            <h3><i class="fas fa-brain skill-icon"></i>Artificial Intelligence</h3>
            <div class="skill-items">
              <span class="skill-item">Machine Learning</span>
              <span class="skill-item">Image Classification</span>
            </div>
          </div>
          <div class="skill-category">
            <h3><i class="fas fa-diagram-project skill-icon"></i>Systems Development</h3>
            <div class="skill-items">
              <span class="skill-item">System Design</span>
              <span class="skill-item">User Management</span>
              <span class="skill-item">Third-Party Integration</span>
            </div>
          </div>
        </div>
      </div>`;
      break;
  }

  const renderPage = () => {
    maincontent.innerHTML = content;

    if (page === "projects") {
      loadProjects();
    }

    scrollToTop();
  };

  renderPage();
}

function loadProjects() {
  const container = document.getElementById("projects-container");
  if (!container) return;
  container.innerHTML = "";
  siteData.portfolio.forEach((project) => {
    const projectCard = document.createElement("div");
    projectCard.className = "project-card";
    projectCard.innerHTML = `<div class="project-image">
        <img src="${project.image}" alt="${project.title}" class="img-fluid" loading="lazy" decoding="async">
      </div>
      <div class="project-content">
        <h4 class="project-title">${project.title}</h4>
        <p class="project-description">${project.description}</p>
        <div class="project-buttons">
          ${project.viewLink ? `<a href="${project.viewLink}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">View Demo</a>` : ""}
          ${project.docLink ? `<a href="${project.docLink}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">View Code</a>` : '<button class="btn btn-outline btn-sm" disabled>Private Code</button>'}
        </div>
      </div>`;
    container.appendChild(projectCard);
    watchImage(projectCard.querySelector("img"));
  });

}

window.addEventListener("resize", function () {
  setScrollable(true);
});
