
export function Navbar() {
  return `
    <header class="site-header">
      <a href="#home" class="brand" aria-label="Sid Creation home">
        <img
          src="/logo/sid-creation-logo.png"
          alt="Sid Creation"
          class="brand-logo"
        />
      </a>

      <button
        class="menu-toggle"
        type="button"
        aria-label="Open navigation menu"
        aria-expanded="false"
      >
        <span></span>
        <span></span>
      </button>

      <nav class="navigation">
        <a href="#home">Home</a>
        <a href="#portfolio">Portfolio</a>
        <a href="#films">Films</a>
        <a href="#about">About</a>
        <a href="#packages">Packages</a>
        <a href="#contact" class="nav-contact">Inquire ↗</a>
      </nav>
    </header>
  `;
}

export function initNavbar() {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".navigation");

  if (!menuButton || !navigation) return;

  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("is-open");

    menuButton.classList.toggle("is-active", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("is-open");
      menuButton.classList.remove("is-active");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}
