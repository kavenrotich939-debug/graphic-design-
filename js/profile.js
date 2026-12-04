function setProfileHeading(heading, text) {
  const [firstLine, ...rest] = text.split("\n");
  heading.replaceChildren(document.createTextNode(firstLine));
  if (rest.length) {
    const emphasized = document.createElement("em");
    emphasized.textContent = rest.join(" ");
    heading.append(document.createElement("br"), emphasized);
  }
}

function loadProfile() {
  const teamData = window.goodsideData && window.goodsideData.team;
  if (!teamData) throw new Error("Team profiles could not be loaded.");
  const memberIndex = teamData.members.findIndex((member) => member.id === document.body.dataset.memberId);
  if (memberIndex < 0) throw new Error("This team profile could not be found.");

  const member = teamData.members[memberIndex];
  document.title = `${member.name} — Goodside Studio`;
  const [firstName, ...lastName] = member.name.split(" ");
  const nameHeading = document.querySelector(".profile-hero h1");
  nameHeading.replaceChildren(document.createTextNode(firstName));
  if (lastName.length) {
    nameHeading.append(document.createElement("br"), document.createTextNode(lastName.join(" ")));
  }

  document.querySelector(".profile-number").textContent =
    `TEAM MEMBER ${String(memberIndex + 1).padStart(2, "0")} / ${String(teamData.members.length).padStart(2, "0")}`;
  document.querySelector(".profile-role").textContent = member.role;
  document.querySelector(".profile-intro").textContent = member.intro;
  const artwork = document.querySelector(".profile-art");
  artwork.className = `profile-art ${member.artClass}`;
  artwork.setAttribute("aria-label", `Abstract portrait graphic for ${member.name}`);
  document.querySelector(".profile-art-initials").textContent = member.initials;
  document.querySelector(".profile-art-note").textContent = member.artNote;
  document.querySelector(".profile-art-index").textContent =
    `${String(memberIndex + 1).padStart(2, "0")} — ${String(teamData.members.length).padStart(2, "0")}`;

  const aboutHeading = document.querySelector(".profile-content h2");
  setProfileHeading(aboutHeading, member.bioHeading);
  document.querySelector(".profile-content .profile-bio").textContent = member.bio;
  const focusTags = document.querySelector(".profile-tags");
  focusTags.replaceChildren();
  member.focusAreas.forEach((area) => {
    const tag = document.createElement("span");
    tag.textContent = area;
    focusTags.append(tag);
  });

  const projectLabel = document.querySelector(".profile-project > span");
  const projectLink = document.querySelector(".profile-project a");
  projectLabel.textContent = member.featuredLabel;
  projectLink.textContent = `${member.featuredProject} ↗`;
  projectLink.href = member.featuredHref;
  document.querySelector(".profile-contact p").textContent = member.contactText;
  document.querySelector(".profile-contact a").href =
    `mailto:hello@goodside.studio?subject=${encodeURIComponent(`Hello ${member.name.split(" ")[0]}`)}`;
  document.querySelectorAll(".current-year").forEach((year) => {
    year.textContent = String(new Date().getFullYear());
  });
}

Promise.resolve()
  .then(loadProfile)
  .catch((error) => {
    const message = document.createElement("p");
    message.className = "profile-load-error section-wrap";
    message.setAttribute("role", "alert");
    message.textContent = "We couldn’t load this profile. Please refresh the page or try again later.";
    document.querySelector(".profile-main").prepend(message);
    console.error("Could not load the team member profile.", error);
  });
