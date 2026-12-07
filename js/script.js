const formatKES = (amount) => `KSh ${new Intl.NumberFormat("en-KE", { maximumFractionDigits: 0 }).format(amount)}`;

function createTextElement(tagName, className, text) {
  const element = document.createElement(tagName);
  element.className = className;
  element.textContent = text;
  return element;
}

function createArtwork(project) {
  const art = createTextElement("div", `project-art art-${project.artwork}`, "");
  art.setAttribute("aria-hidden", "true");

  if (project.artwork === "kin") {
    const stamp = createTextElement("span", "art-stamp", project.kicker);
    const mark = createTextElement("span", "kin-name", project.mark);
    mark.append(createTextElement("span", "", project.submark));
    art.append(stamp, mark);
    art.append(createTextElement("span", "kin-fruit fruit-one", "✳"));
    art.append(createTextElement("span", "kin-fruit fruit-two", "●"));
  } else if (project.artwork === "slow") {
    art.append(createTextElement("span", "slow-top", project.kicker));
    art.append(createTextElement("span", "slow-orb", ""));
    art.append(createTextElement("span", "slow-bottom", project.mark));
  } else if (project.artwork === "goodday") {
    art.append(createTextElement("span", "goodday-sun", "☼"));
    art.append(createTextElement("span", "goodday-label", project.mark));
    art.append(createTextElement("span", "goodday-sub", project.submark));
  } else if (project.artwork === "open") {
    art.append(createTextElement("span", "open-circle", ""));
    art.append(createTextElement("span", "open-title", project.mark));
    art.append(createTextElement("span", "open-small", project.submark));
  } else if (project.artwork === "field") {
    art.append(createTextElement("span", "field-mark", project.mark));
    art.append(createTextElement("span", "field-line", ""));
    art.append(createTextElement("span", "field-copy", project.submark));
  } else if (project.artwork === "sunday") {
    art.append(createTextElement("span", "sunday-sun", ""));
    art.append(createTextElement("span", "sunday-title", project.mark));
    art.append(createTextElement("span", "sunday-note", project.submark));
  }

  art.append(createTextElement("span", "art-number", project.number));
  return art;
}

function renderPortfolio(portfolio) {
  const filters = document.querySelector("#project-filters");
  const grid = document.querySelector("#project-grid");
  const emptyState = document.querySelector("#project-empty");
  const filterOptions = [{ id: "all", label: "All projects" }, ...portfolio.categories];

  filters.replaceChildren();
  filterOptions.forEach((category, index) => {
    const button = createTextElement("button", `filter-button${index === 0 ? " is-active" : ""}`, category.label);
    button.type = "button";
    button.dataset.filter = category.id;
    button.setAttribute("aria-pressed", String(index === 0));
    if (index === 0) {
      const count = createTextElement("span", "", String(portfolio.projects.length).padStart(2, "0"));
      button.append(document.createTextNode(" "), count);
    }
    filters.append(button);
  });

  grid.replaceChildren();
  portfolio.projects.forEach((project) => {
    const card = document.createElement("article");
    card.className = `project-card${project.featured ? " project-large" : ""}`;
    card.dataset.category = project.category;

    const link = document.createElement("a");
    link.href = "contact.html#quote";
    link.setAttribute("aria-label", `Ask us about a project like ${project.title}`);
    link.append(createArtwork(project));

    const meta = document.createElement("div");
    meta.className = "project-meta";
    const copy = document.createElement("div");
    copy.append(
      createTextElement("h3", "", project.title),
      createTextElement("p", "", project.services)
    );
    meta.append(copy, createTextElement("span", "project-year", String(project.year)));
    card.append(link, meta);
    grid.append(card);
  });

  filters.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-filter]");
    if (!button) return;
    let visibleCount = 0;

    filters.querySelectorAll("button").forEach((filter) => {
      const active = filter === button;
      filter.classList.toggle("is-active", active);
      filter.setAttribute("aria-pressed", String(active));
    });

    grid.querySelectorAll(".project-card").forEach((card) => {
      const visible = button.dataset.filter === "all" || card.dataset.category === button.dataset.filter;
      card.hidden = !visible;
      if (visible) visibleCount += 1;
    });

    emptyState.hidden = visibleCount > 0;
  });
}

function renderServices(serviceData) {
  const serviceList = document.querySelector("#service-list");
  serviceList.replaceChildren();

  serviceData.services.forEach((service, index) => {
    const row = document.createElement("article");
    row.className = "service-row";
    const content = document.createElement("div");
    content.append(
      createTextElement("h3", "", service.name),
      createTextElement("p", "", service.summary)
    );
    row.append(
      createTextElement("span", "service-index", String(index + 1).padStart(2, "0")),
      content,
      createTextElement("span", "service-price", `From ${formatKES(service.startingPrice)}`)
    );
    serviceList.append(row);
  });
}

function renderPricing(serviceData) {
  const pricingTable = document.querySelector("#pricing-table");
  pricingTable.replaceChildren();

  serviceData.packages.forEach((plan) => {
    const card = document.createElement("article");
    card.className = `pricing-card${plan.featured ? " is-featured" : ""}`;
    if (plan.featured) card.append(createTextElement("span", "pricing-badge", "Most popular"));
    card.append(
      createTextElement("h3", "", plan.name),
      createTextElement("p", "pricing-description", plan.subtitle),
      createTextElement("p", "pricing-amount", formatKES(plan.price))
    );
    const features = document.createElement("ul");
    plan.features.forEach((feature) => features.append(createTextElement("li", "", feature)));
    card.append(features);
    const link = createTextElement("a", "pricing-link", "Get a quote ↗");
    link.href = "contact.html#quote";
    card.append(link);
    pricingTable.append(card);
  });
}

function renderTeam(teamData) {
  const teamList = document.querySelector("#team-list");
  teamList.replaceChildren();

  teamData.members.forEach((member) => {
    const link = document.createElement("a");
    link.className = "team-member";
    link.href = `team/${member.id}.html`;
    const avatar = createTextElement("span", `avatar ${member.avatarClass}`, member.initials.slice(0, 1));
    avatar.setAttribute("aria-hidden", "true");
    const copy = document.createElement("span");
    copy.className = "team-member-copy";
    copy.append(
      createTextElement("strong", "", member.name),
      createTextElement("small", "", member.role)
    );
    link.append(avatar, copy);
    teamList.append(link);
  });
}

function renderQuoteServices(serviceData) {
  const picker = document.querySelector("#service-options");
  picker.replaceChildren();

  serviceData.services.forEach((service) => {
    const label = document.createElement("label");
    label.className = "check-option";
    const input = document.createElement("input");
    input.type = "checkbox";
    input.name = "services";
    input.value = service.id;
    input.dataset.price = String(service.startingPrice);
    input.setAttribute("aria-label", service.name);
    input.addEventListener("change", updateEstimate);
    label.append(
      input,
      createTextElement("span", "custom-check", ""),
      createTextElement("span", "check-name", service.name),
      createTextElement("small", "", `from ${formatKES(service.startingPrice)}`)
    );
    picker.append(label);
  });
  updateEstimate();
}

function updateEstimate() {
  const selectedServices = [...document.querySelectorAll('input[name="services"]:checked')];
  const estimate = selectedServices.reduce((total, input) => total + Number(input.dataset.price), 0);
  document.querySelector("#estimate").textContent = selectedServices.length
    ? `${formatKES(estimate)}+`
    : "Select a service";
}

function setFieldError(field, message, statusElement) {
  statusElement.textContent = message;
  statusElement.className = "form-message is-error";
  field.setAttribute("aria-invalid", "true");
  field.setCustomValidity(message);
  field.reportValidity();
  field.focus();
}

function setupQuoteForm() {
  const form = document.querySelector("#quote-form");
  const message = document.querySelector("#form-message");
  const serviceOptions = document.querySelector("#service-options");

  form.querySelectorAll("input, textarea").forEach((field) => {
    field.addEventListener("input", () => {
      field.setCustomValidity("");
      field.setAttribute("aria-invalid", "false");
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    message.replaceChildren();
    message.className = "form-message";

    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const phone = form.elements.phone.value.trim();
    const budget = form.elements.budget.value || "Not specified";
    const timeline = form.elements.timeline.value || "Flexible / not sure";
    const description = form.elements.description.value.trim();
    const phoneForValidation = phone.replace(/[\s()-]/g, "");

    if (name.length < 2) {
      setFieldError(form.elements.name, "Please enter your name.", message);
      return;
    }
    if (!form.elements.email.validity.valid || !email) {
      setFieldError(form.elements.email, "Please enter a valid email address.", message);
      return;
    }
    if (!/^(?:\+254|0)(?:1|7)\d{8}$/.test(phoneForValidation)) {
      setFieldError(form.elements.phone, "Enter a Kenyan number, for example 0712345678 or +254712345678.", message);
      return;
    }
    const selectedServices = [...form.querySelectorAll('input[name="services"]:checked')];
    if (selectedServices.length === 0) {
      message.textContent = "Please select at least one service.";
      message.classList.add("is-error");
      serviceOptions.querySelector("input").focus();
      return;
    }
    if (description.length < 10) {
      setFieldError(form.elements.description, "Please tell us a little more about the project.", message);
      return;
    }

    const serviceNames = selectedServices
      .map((input) => serviceData.services.find((service) => service.id === input.value)?.name)
      .filter(Boolean);
    const estimatedMinimum = selectedServices.reduce((total, input) => total + Number(input.dataset.price), 0);
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Services: ${serviceNames.join(", ")}`,
      `Estimated project minimum: ${formatKES(estimatedMinimum)}+`,
      `Approximate budget: ${budget}`,
      `Ideal start: ${timeline}`,
      "",
      "Project details:",
      description
    ].join("\n");
    const mailLink = document.createElement("a");
    mailLink.href = `mailto:hello@goodside.studio?subject=${encodeURIComponent(`Quote request from ${name}`)}&body=${encodeURIComponent(body)}`;
    mailLink.textContent = "Open your email to send the request";
    message.append(
      document.createTextNode("Your quote request is ready. This frontend demo does not store or send submissions. "),
      mailLink
    );
    message.classList.add("is-success");
  });
}

function setupNavigation() {
  const menuToggle = document.querySelector(".menu-toggle");
  const primaryNav = document.querySelector("#primary-nav");
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    menuToggle.setAttribute("aria-label", expanded ? "Open menu" : "Close menu");
    primaryNav.classList.toggle("is-open", !expanded);
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open menu");
      primaryNav.classList.remove("is-open");
    });
  });
}

function loadSiteData() {
  return Promise.resolve(window.goodsideData).then((data) => {
    if (!data) throw new Error("Site data could not be loaded.");
    return data;
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();
setupNavigation();
let serviceData;

if (document.querySelector("[data-loading]")) {
  loadSiteData()
    .then((data) => {
      serviceData = data.services;
      if (document.querySelector("#project-grid")) renderPortfolio(data.portfolio);
      if (document.querySelector("#service-list")) renderServices(data.services);
      if (document.querySelector("#pricing-table")) renderPricing(data.services);
      if (document.querySelector("#team-list")) renderTeam(data.team);
      if (document.querySelector("#service-options")) {
        renderQuoteServices(data.services);
        setupQuoteForm();
      }
      document.querySelectorAll("[data-loading]").forEach((element) => element.removeAttribute("data-loading"));
    })
    .catch((error) => {
      const dataError = document.querySelector("#data-error");
      dataError.hidden = false;
      dataError.textContent = "We couldn’t load the site content. Please refresh the page and try again.";
      console.error("Could not load the agency website data.", error);
    });
}
