
function createProfileTextElement(tagName, className, text) {
  const element = document.createElement(tagName);
  element.className = className;
  element.textContent = text;
  return element;
}

function setProfileHeading(heading, text) {
  const [firstLine, ...rest] = text.split("\n");

  heading.replaceChildren(document.createTextNode(firstLine));

  if (rest.length) {
    const emphasized = document.createElement("em");
    emphasized.textContent = rest.join(" ");

    heading.append(document.createElement("br"), emphasized);
  }
}

function renderMemberProjects(member, portfolio) {
  const projects = portfolio.projects.filter(
    (project) => project.creativeId === member.id
  );

  if (!projects.length) return;

  const section = document.createElement("section");
  section.className = "profile-work section-wrap";
  section.setAttribute("aria-labelledby", "profile-work-title");

  const heading = document.createElement("div");
  heading.className = "profile-work-heading";

  heading.append(
    createProfileTextElement("p", "eyebrow", "Selected collaborations"),
    createProfileTextElement(
      "h2",
      "",
      `Work with ${member.name.split(" ")[0]}`
    )
  );

  heading.querySelector("h2").id = "profile-work-title";

  const grid = document.createElement("div");
  grid.className = "profile-work-grid";

  projects.forEach((project) => {
    const category = portfolio.categories.find(
      (item) => item.id === project.category
    );

    const link = document.createElement("a");
    link.className = "profile-work-card";
    link.href = `../project.html?id=${encodeURIComponent(project.id)}`;

    link.append(
      createProfileTextElement(
        "span",
        "profile-work-meta",
        `${category ? category.label : project.category} · ${project.year}`
      ),
      createProfileTextElement("strong", "", project.title),
      createProfileTextElement(
        "span",
        "profile-work-summary",
        project.summary
      ),
      createProfileTextElement(
        "span",
        "profile-work-action",
        "Read case study ↗"
      )
    );

    grid.append(link);
  });

  section.append(heading, grid);

  document
    .querySelector(".profile-content")
    .insertAdjacentElement("afterend", section);
}

async function loadProfile() {
  const response = await fetch("../data/site-data.json");

  if (!response.ok) {
    throw new Error("Site data could not be loaded.");
  }

  const siteData = await response.json();
  const teamData = siteData && siteData.team;

  if (!teamData || !siteData.portfolio) {
    throw new Error("Team profiles could not be loaded.");
  }

  const memberIndex = teamData.members.findIndex(
    (member) => member.id === document.body.dataset.memberId
  );

  if (memberIndex < 0) {
    throw new Error("This team profile could not be found.");
  }

  const member = teamData.members[memberIndex];

  // Individual WhatsApp numbers
  const whatsappNumbers = {
    "kevine-rotich": "254728640628",
    "mary-wangui": "254789063431",
    "carol-koech": "254726208802"
  };

  const whatsappNumber = whatsappNumbers[member.id];

  document.title = `${member.name} — Goodside Studio`;

  const [firstName, ...lastName] = member.name.split(" ");
  const nameHeading = document.querySelector(".profile-hero h1");

  nameHeading.replaceChildren(document.createTextNode(firstName));

  if (lastName.length) {
    nameHeading.append(
      document.createElement("br"),
      document.createTextNode(lastName.join(" "))
    );
  }

  document.querySelector(".profile-number").textContent =
    `TEAM MEMBER ${String(memberIndex + 1).padStart(2, "0")} / ${String(teamData.members.length).padStart(2, "0")}`;

  document.querySelector(".profile-role").textContent = member.role;
  document.querySelector(".profile-intro").textContent = member.intro;

  const artwork = document.querySelector(".profile-art");
  artwork.className = `profile-art ${member.artClass}`;

  artwork.setAttribute(
    "aria-label",
    `Abstract portrait graphic for ${member.name}`
  );

  document.querySelector(".profile-art-initials").textContent =
    member.initials;

  document.querySelector(".profile-art-note").textContent =
    member.artNote;

  document.querySelector(".profile-art-index").textContent =
    `${String(memberIndex + 1).padStart(2, "0")} — ${String(teamData.members.length).padStart(2, "0")}`;

  const aboutHeading = document.querySelector(".profile-content h2");
  setProfileHeading(aboutHeading, member.bioHeading);

  document.querySelector(".profile-content .profile-bio").textContent =
    member.bio;

  const focusTags = document.querySelector(".profile-tags");
  focusTags.replaceChildren();

  member.focusAreas.forEach((area) => {
    const tag = document.createElement("span");
    tag.textContent = area;
    focusTags.append(tag);
  });

  renderMemberProjects(member, siteData.portfolio);

  const projectLabel = document.querySelector(".profile-project > span");
  const projectLink = document.querySelector(".profile-project a");

  projectLabel.textContent = member.featuredLabel;
  projectLink.textContent = `${member.featuredProject} ↗`;
  projectLink.href = member.featuredHref;

  document.querySelector(".profile-contact p").textContent =
    member.contactText;

  // Email contact
  const contactLink = document.querySelector(".profile-contact a");

  contactLink.href =
    `https://mail.google.com/mail/?view=cm&fs=1&to=goodsidestudio.hello@gmail.com&su=${encodeURIComponent(`Hello ${member.name.split(" ")[0]}`)}`;

  // Individual WhatsApp contact
  if (whatsappNumber) {
    const whatsappLink = document.createElement("a");

    whatsappLink.href =
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Hello ${member.name.split(" ")[0]}, I found your profile on Goodside Studio.`)}`;

    whatsappLink.textContent = "Chat on WhatsApp ↗";
    whatsappLink.target = "_blank";
    whatsappLink.rel = "noopener noreferrer";
    whatsappLink.className = "profile-whatsapp";

    contactLink.insertAdjacentElement("afterend", whatsappLink);
  }

  document.querySelectorAll(".current-year").forEach((year) => {
    year.textContent = String(new Date().getFullYear());
  });
}

loadProfile().catch((error) => {
  const message = document.createElement("p");
  message.className = "profile-load-error section-wrap";
  message.setAttribute("role", "alert");

  message.textContent =
    "We couldn’t load this profile. Please refresh the page or try again later.";

  document.querySelector(".profile-main").prepend(message);

  console.error("Could not load the team member profile.", error);
});
