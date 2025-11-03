let activeSection = "";
let isScrolled = false;

// Elements
const navbar = document.getElementById("navbar");
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileMenu = document.getElementById("mobileMenu");
const navLinks = document.querySelectorAll(".nav-link");
const navLinksMobile = document.querySelectorAll(".nav-link-mobile");

// Sections to observe
const sections = [
  "concepto",
  "tipos",
  "firmware",
  "particion",
  "kernel",
  "gestion",
  "interfaz",
];

// Scroll to top function
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Scroll to section function
function scrollToSection(id) {
  const element = document.getElementById(id);
  if (element) {
    const offset = 100;
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });
  }

  // Close mobile menu
  mobileMenu.classList.remove("active");

  // Update icon
  const icon = mobileMenuBtn.querySelector("i");
  icon.setAttribute("data-feather", "menu");
  feather.replace();
}

// Handle scroll
function handleScroll() {
  // Update navbar style
  const scrollY = window.scrollY;

  if (scrollY > 50 && !isScrolled) {
    navbar.classList.add("scrolled");
    isScrolled = true;
  } else if (scrollY <= 50 && isScrolled) {
    navbar.classList.remove("scrolled");
    isScrolled = false;
  }

  // Detect active section
  const scrollPosition = window.scrollY + 200;

  for (let i = sections.length - 1; i >= 0; i--) {
    const section = document.getElementById(sections[i]);
    if (section && section.offsetTop <= scrollPosition) {
      if (activeSection !== sections[i]) {
        activeSection = sections[i];
        updateActiveLinks();
      }
      break;
    }
  }
}

// Update active navigation links
function updateActiveLinks() {
  // Desktop links
  navLinks.forEach((link) => {
    const section = link.getAttribute("data-section");
    if (section === activeSection) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });

  // Mobile links
  navLinksMobile.forEach((link) => {
    const section = link.getAttribute("data-section");
    if (section === activeSection) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}

// Toggle mobile menu
function toggleMobileMenu() {
  mobileMenu.classList.toggle("active");

  // Update icon
  const icon = mobileMenuBtn.querySelector("i");
  if (mobileMenu.classList.contains("active")) {
    icon.setAttribute("data-feather", "x");
  } else {
    icon.setAttribute("data-feather", "menu");
  }
  feather.replace();
}

// Event listeners
window.addEventListener("scroll", handleScroll);
mobileMenuBtn.addEventListener("click", toggleMobileMenu);

// Add click handlers to navigation links
navLinks.forEach((link) => {
  link.addEventListener("click", function () {
    const section = this.getAttribute("data-section");
    scrollToSection(section);
  });
});

navLinksMobile.forEach((link) => {
  link.addEventListener("click", function () {
    const section = this.getAttribute("data-section");
    scrollToSection(section);
  });
});
