
function createGalleryArtwork(project, index) {
  const artwork = createArtwork(project);
  artwork.classList.add("gallery-artwork", `gallery-variant-${index % 3}`);
  return artwork;
}

function renderProjectGallery(project) {
  const gallery = document.querySelector("#project-gallery");
  const lightbox = document.querySelector("#gallery-lightbox");
  const lightboxArt = document.querySelector("#gallery-lightbox-art");
  const caption = document.querySelector("#gallery-caption");
  const counter = document.querySelector("#gallery-counter");
  const previous = document.querySelector("#gallery-previous");
  const next = document.querySelector("#gallery-next");
  const close = document.querySelector("#gallery-close");

  let activeIndex = 0;

  const showSlide = (index) => {
    activeIndex = (index + project.gallery.length) % project.gallery.length;

    lightboxArt.replaceChildren(
      createGalleryArtwork(project, activeIndex)
    );

    caption.textContent = project.gallery[activeIndex];

    counter.textContent =
      `${String(activeIndex + 1).padStart(2, "0")} / ${String(project.gallery.length).padStart(2, "0")}`;
  };

  project.gallery.forEach((label, index) => {
    const item = document.createElement("button");
    item.className = "project-gallery-item";
    item.type = "button";
    item.dataset.galleryIndex = String(index);
    item.setAttribute("aria-label", `View ${label}`);

    const frame = document.createElement("div");
    frame.className = "project-gallery-frame";
    frame.append(createGalleryArtwork(project, index));

    item.append(
      frame,
      createTextElement("span", "project-gallery-caption", label)
    );

    gallery.append(item);
  });

  gallery.addEventListener("click", (event) => {
    const item = event.target.closest("button[data-gallery-index]");

    if (!item) return;

    showSlide(Number(item.dataset.galleryIndex));
    lightbox.showModal();
  });

  previous.addEventListener("click", () => showSlide(activeIndex - 1));
  next.addEventListener("click", () => showSlide(activeIndex + 1));
  close.addEventListener("click", () => lightbox.close());

  lightbox.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showSlide(activeIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showSlide(activeIndex + 1);
    } else if (event.key === "Escape") {
      event.preventDefault();
      lightbox.close();
    }
  });

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      lightbox.close();
    }
  });
}

function renderRelatedProjects(project, portfolio) {
  const relatedProjects = portfolio.projects
    .filter((item) => item.id !== project.id)
    .sort((first, second) => {
      const firstMatch = Number(first.creativeId === project.creativeId);
      const secondMatch = Number(second.creativeId === project.creativeId);

      return secondMatch - firstMatch || second.year - first.year;
    })
    .slice(0, 3);

  const container = document.querySelector("#related-projects");

  relatedProjects.forEach((related) => {
    const link = document.createElement("a");
    link.className = "related-project";
    link.href = `project.html?id=${encodeURIComponent(related.id)}`;

    link.setAttribute(
      "aria-label",
      `Read the ${related.title} case study`
    );

    const artwork = createArtwork(related);
    artwork.classList.add("related-project-art");

    const details = document.createElement("div");
    details.className = "related-project-details";

    const category = portfolio.categories.find(
      (item) => item.id === related.category
    );

    details.append(
      createTextElement(
        "span",
        "eyebrow",
        `${category ? category.label : related.category} · ${related.year}`
      ),
      createTextElement("h3", "", related.title),
      createTextElement("p", "", related.summary),
      createTextElement(
        "span",
        "related-project-action",
        "Explore project ↗"
      )
    );

    link.append(artwork, details);
    container.append(link);
  });
}

async function loadProjectPage() {
  const response = await fetch("data/site-data.json");

  if (!response.ok) {
    throw new Error("Site data could not be loaded.");
  }

  const data = await response.json();

  if (!data || !window.goodsideFavorites) {
    throw new Error("Project content could not be loaded.");
  }

  const projectId = new URLSearchParams(window.location.search).get("id");

  const project = data.portfolio.projects.find(
    (item) => item.id === projectId
  );

  if (!project) {
    throw new Error("This project could not be found.");
  }

  const category = data.portfolio.categories.find(
    (item) => item.id === project.category
  );

  const creativeLead = data.team.members.find(
    (member) => member.id === project.creativeId
  );

  if (!creativeLead) {
    throw new Error(`Creative lead "${project.creativeId}" was not found.`);
  }

  if (!project.gallery || project.gallery.length === 0) {
    throw new Error(`The ${project.title} project gallery is empty.`);
  }

  document.title = `${project.title} — Goodside Studio`;

  document.querySelector("#project-crumb-title").textContent =
    project.title;

  document.querySelector("#project-meta").textContent =
    `${category ? category.label : project.category} · ${project.year} · ${project.services}`;

  document.querySelector("#project-title").textContent =
    project.title;

  document.querySelector("#project-summary").textContent =
    project.summary;

  document.querySelector("#project-challenge").textContent =
    project.challenge;

  document.querySelector("#project-approach").textContent =
    project.approach;

  const heroArtwork = createArtwork(project);
  heroArtwork.classList.add("project-detail-artwork");

  document.querySelector("#project-hero-art").append(heroArtwork);

  const creativeLink = document.createElement("a");
  creativeLink.href = `team/${creativeLead.id}.html`;
  creativeLink.className = "project-creative-link";

  const avatar = createTextElement(
    "span",
    `project-creative-avatar ${creativeLead.avatarClass}`,
    creativeLead.initials
  );

  avatar.setAttribute("aria-hidden", "true");

  const creativeText = document.createElement("span");
  creativeText.className = "project-creative-copy";

  creativeText.append(
    createTextElement("small", "", "Meet the artist"),
    createTextElement("strong", "", creativeLead.name),
    createTextElement("small", "", creativeLead.role)
  );

  creativeLink.append(
    avatar,
    creativeText,
    createTextElement("span", "project-creative-arrow", "↗")
  );

  document.querySelector("#project-creative").append(
    createTextElement("p", "eyebrow", "Creative lead"),
    creativeLink
  );

  const storedFavorites = window.goodsideFavorites.read();
  let favorites = storedFavorites.ids;

  const favoriteButton = document.querySelector("#project-favorite");
  const favoriteStatus = document.querySelector("#project-favorite-status");

  const updateFavoriteButton = () => {
    const saved = favorites.has(project.id);

    favoriteButton.textContent = saved
      ? "★ Saved project"
      : "☆ Save project";

    favoriteButton.setAttribute("aria-pressed", String(saved));
  };

  if (storedFavorites.error) {
    favoriteStatus.textContent =
      "Saved projects could not be loaded from this browser.";
  }

  updateFavoriteButton();

  favoriteButton.addEventListener("click", () => {
    const updatedFavorites = new Set(favorites);
    const wasSaved = updatedFavorites.has(project.id);

    if (wasSaved) {
      updatedFavorites.delete(project.id);
    } else {
      updatedFavorites.add(project.id);
    }

    const error = window.goodsideFavorites.save(updatedFavorites);

    if (error) {
      favoriteStatus.textContent =
        "Could not update saved projects in this browser.";
      return;
    }

    favorites = updatedFavorites;
    updateFavoriteButton();

    favoriteStatus.textContent =
      `${project.title} ${wasSaved ? "removed from" : "saved to"} your saved projects.`;
  });

  renderProjectGallery(project);
  renderRelatedProjects(project, data.portfolio);
}

loadProjectPage().catch((error) => {
  const message = document.querySelector("#project-load-error");

  message.hidden = false;

  message.textContent =
    "We couldn’t load this project. Return to the portfolio and choose another project.";

  document.querySelectorAll(
    ".project-detail-hero, .project-story, .project-gallery-section, .related-work-section, .project-contact"
  ).forEach((section) => {
    section.hidden = true;
  });

  console.error("Could not load the project page.", error);
});
