
const STORAGE_KEY = "goodside-client-portal";

const seedProjects = [];

function getState() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || null;
  } catch {
    return null;
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function escapeText(text) {
  const span = document.createElement("span");
  span.textContent = String(text);
  return span.innerHTML;
}

function renderProjects(projects) {
  const active = projects.filter(
    (project) => project.status !== "Complete"
  ).length;

  document.querySelector("#portal-project-summary").innerHTML =
    `<article><strong>${projects.length}</strong><span>Total projects</span></article>` +
    `<article><strong>${active}</strong><span>Active projects</span></article>` +
    `<article><strong>${projects.filter((project) => project.approval === "pending").length}</strong><span>Awaiting approval</span></article>`;

  const list = document.querySelector("#portal-project-list");
  list.replaceChildren();

  if (!projects.length) {
    list.innerHTML = `
      <div class="portal-empty">
        <h2>Welcome to Goodside Studio.</h2>
        <p>You don't have any projects yet.</p>
        <p>Submit a project request to get started.</p>
      </div>
    `;
    return;
  }

  projects.forEach((project) => {
    const card = document.createElement("article");
    card.className = "portal-project-card";

    card.innerHTML = `
      <div class="portal-project-top">
        <div>
          <p>${escapeText(project.id)} · ${escapeText(project.service)}</p>
          <h2>${escapeText(project.title)}</h2>
        </div>
        <span class="portal-status">${escapeText(project.status)}</span>
      </div>

      <p class="portal-project-details">${escapeText(project.details)}</p>

      <div class="portal-progress-label">
        <span>Progress</span>
        <strong>${project.progress}%</strong>
      </div>

      <div class="portal-progress">
        <span style="width:${project.progress}%"></span>
      </div>

      <div class="portal-project-meta">
        <span>Due <strong>${escapeText(project.deadline)}</strong></span>
        <span>${project.files.length} file${project.files.length === 1 ? "" : "s"}</span>
      </div>

      <div class="portal-file-list">
        ${project.files.map((file) => `<span>↗ ${escapeText(file)}</span>`).join("")}
      </div>

      ${project.approval === "pending"
        ? `<div class="portal-approval">
            <span>Waiting for your decision</span>
            <button type="button" data-approve="${escapeText(project.id)}" data-decision="approved">Approve</button>
            <button type="button" data-approve="${escapeText(project.id)}" data-decision="changes">Request changes</button>
          </div>`
        : `<div class="portal-approval">
            <span>${project.approval === "approved" ? "Approved" : project.approval === "changes" ? "Changes requested" : "Awaiting studio review"}</span>
          </div>`
      }

      <details class="portal-timeline">
        <summary>Project activity</summary>
        <div>
          ${project.updates.map(([date, text]) =>
            `<p><time>${escapeText(date)}</time>${escapeText(text)}</p>`
          ).join("")}
        </div>
      </details>
    `;

    list.append(card);
  });
}

function renderUpdates(projects) {
  const updates = document.querySelector("#portal-updates");
  updates.replaceChildren();

  if (!projects.length) {
    updates.innerHTML = `
      <p class="portal-empty">
        No studio updates yet. Updates will appear here when your team shares them.
      </p>
    `;
    return;
  }

  projects.forEach((project) => {
    const section = document.createElement("article");
    section.className = "portal-update-card";

    section.innerHTML =
      `<p class="eyebrow">${escapeText(project.id)} · ${escapeText(project.title)}</p>` +
      project.updates.map(([date, text]) =>
        `<div><time>${escapeText(date)}</time><p>${escapeText(text)}</p></div>`
      ).join("");

    updates.append(section);
  });
}

function renderDashboard(state) {
  document.querySelector("#portal-login").hidden = true;
  document.querySelector("#portal-dashboard").hidden = false;

  document.querySelector("#portal-client-name").textContent = state.client.name;
  document.querySelector("#portal-avatar").textContent =
    state.client.name.charAt(0).toUpperCase();

  document.querySelector("#portal-greeting").textContent =
    `Good to see you, ${state.client.name.split(" ")[0]}`;

  renderProjects(state.projects);
  renderUpdates(state.projects);
}

function initPortal() {
  const loginForm = document.querySelector("#portal-login-form");
  const projectForm = document.querySelector("#project-form");
  const dialog = document.querySelector("#project-dialog");

  let state = getState();

  if (state && state.client) {
    renderDashboard(state);
  }

  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!loginForm.reportValidity()) return;

    state = {
      client: {
        name: document.querySelector("#portal-name").value.trim()
      },
      projects: seedProjects
    };

    saveState(state);
    loginForm.reset();
    renderDashboard(state);
  });

  document.querySelector("#portal-signout").addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    state = null;

    document.querySelector("#portal-dashboard").hidden = true;
    document.querySelector("#portal-login").hidden = false;
  });

  document.querySelector("#new-project-button").addEventListener("click", () => {
    dialog.showModal();
  });

  document.querySelector("#project-dialog-close").addEventListener("click", () => {
    dialog.close();
  });

  projectForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!projectForm.reportValidity()) return;

    const formData = new FormData(projectForm);
    const fileInput = projectForm.elements.files;
    const files = [...fileInput.files].map((file) => file.name);

    state.projects.unshift({
      id: `GS-${1049 + state.projects.length}`,
      title: formData.get("title").trim(),
      service: formData.get("service"),
      status: "Submitted",
      progress: 0,
      deadline: "To be confirmed",
      details: formData.get("details").trim(),
      files,
      approval: "none",
      updates: [
        ["Today", "Project request submitted. Awaiting studio review."]
      ]
    });

    saveState(state);
    renderDashboard(state);
    projectForm.reset();
    dialog.close();
  });

  document.querySelector("#portal-project-list").addEventListener("click", (event) => {
    const button = event.target.closest("[data-approve]");
    if (!button) return;

    const project = state.projects.find(
      (item) => item.id === button.dataset.approve
    );

    if (!project) return;

    project.approval = button.dataset.decision;

    project.updates.unshift([
      "Today",
      project.approval === "approved"
        ? "Client approved the latest direction."
        : "Client requested changes."
    ]);

    saveState(state);
    renderProjects(state.projects);
    renderUpdates(state.projects);
  });

  document.querySelectorAll(".portal-side-nav button").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".portal-side-nav button").forEach((item) => {
        item.classList.remove("is-active");
      });

      button.classList.add("is-active");

      const showingProjects = button.dataset.view === "projects";

      document.querySelector("#portal-projects-view").hidden = !showingProjects;
      document.querySelector("#portal-messages-view").hidden = showingProjects;

      document.querySelector("#portal-heading").textContent =
        showingProjects ? "Your projects" : "Studio updates";
    });
  });
}

document.addEventListener("DOMContentLoaded", initPortal);
