const certifications = [
  {
    title: "Oracle Cloud Infrastructure AI Certified Foundations Associate",
    issuer: "Oracle",
    url: "https://catalog-education.oracle.com/ords/certview/sharebadge_m?id=2C8E3875CAEEE3739894D7EC6F0207686FE7EB621D489E95E6A00F5D121BB670",
  },
  {
    title: "Oracle AI Database Certified Foundations Associate",
    issuer: "Oracle",
    url: "https://catalog-education.oracle.com/ords/certview/sharebadge_m?id=A634E79DF059591773EAE801EE9655CF11DC64DAC56A39FFEE95DEED2EA1C72C",
  },
  {
    title: "Oracle Cloud Infrastructure Certified Foundations Associate",
    issuer: "Oracle",
    url: "https://catalog-education.oracle.com/ords/certview/sharebadge_m?id=DB07393B029FEBC25A0B5B0C192D6FDA7DEA155BA204031FEB64FC081CBD6FCA",
  },
  {
    title: "SQL and Relational Databases 101",
    issuer: "Cognitive Class",
    url: "https://courses.cognitiveclass.ai/certificates/4cf392f71a574e0487c962ab53310cb3",
  },
];

const certificationList = document.querySelector("#certification-list");

const badgeIcon = `
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="8.5" r="5.75"></circle>
    <path d="m9.7 8.5 1.55 1.55 3.05-3.1"></path>
    <path d="m8.6 13.4-1.1 6.1 4.5-2.2 4.5 2.2-1.1-6.1"></path>
  </svg>
`;

const externalLinkIcon = `
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M14 4h6v6M20 4l-9 9"></path>
    <path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"></path>
  </svg>
`;

certifications.forEach(({ title, issuer, url }) => {
  const card = document.createElement("a");
  card.className = "content-card certification-card";
  card.href = url;
  card.target = "_blank";
  card.rel = "noopener noreferrer";
  card.setAttribute("aria-label", `${title} from ${issuer} - View Credential (opens in a new tab)`);

  const icon = document.createElement("span");
  icon.className = "certification-icon";
  icon.setAttribute("aria-hidden", "true");
  icon.innerHTML = badgeIcon;

  const heading = document.createElement("h3");
  heading.textContent = title;

  const issuerLabel = document.createElement("p");
  issuerLabel.className = "certification-issuer";
  issuerLabel.textContent = issuer;

  const action = document.createElement("span");
  action.className = "credential-action";
  action.innerHTML = `View Credential ${externalLinkIcon}`;

  card.append(icon, heading, issuerLabel, action);
  certificationList.append(card);
});

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");
const navigationLinks = [...navigation.querySelectorAll("a")];
const backToTop = document.querySelector(".back-to-top");
const profileImage = document.querySelector(".profile-image");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
  navigation.classList.toggle("is-open", !isExpanded);
});

navigationLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  });
});

profileImage.addEventListener("error", () => {
  profileImage.closest(".profile-frame").classList.add("image-missing");
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

window.addEventListener("scroll", () => {
  backToTop.classList.toggle("is-visible", window.scrollY > 400);
}, { passive: true });

const observedSections = navigationLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;

    navigationLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${entry.target.id}`;
      if (isActive) {
        link.classList.add("active");
        link.setAttribute("aria-current", "location");
      } else {
        link.classList.remove("active");
        link.removeAttribute("aria-current");
      }
    });
  });
}, {
  rootMargin: "-25% 0px -60% 0px",
});

observedSections.forEach((section) => sectionObserver.observe(section));
