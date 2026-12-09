
const desktopImages = [
  "/images/hero/desktop/slide-01.JPG",
  "/images/hero/desktop/slide-02.JPG",
  "/images/hero/desktop/slide-03.JPG",
];

const mobileImages = [
  "/images/hero/mobile/slide-01.JPG",
  "/images/hero/mobile/slide-02.JPG",
  "/images/hero/mobile/slide-03.JPG",
  "/images/hero/mobile/slide-04.JPG",
  "/images/hero/mobile/slide-05.JPG",
];

function renderSlides(images) {
  return images.map((image, index) => `
    <div class="hero-slide ${index === 0 ? "is-active" : ""}">
      <img
        src="${image}"
        alt=""
        ${index === 0 ? 'fetchpriority="high"' : 'loading="eager"'}
      />
    </div>
  `).join("");
}

export function Hero() {
  return `
    <section class="hero" id="home">

      <div class="hero-slideshow hero-slideshow-desktop" aria-hidden="true">
        ${renderSlides(desktopImages)}
      </div>

      <div class="hero-slideshow hero-slideshow-mobile" aria-hidden="true">
        ${renderSlides(mobileImages)}
      </div>

      <div class="hero-overlay"></div>

      <div class="hero-content">
        <p class="hero-eyebrow">
          SID CREATION · WEDDING PHOTOGRAPHY
        </p>

        <h1>
          Every love story<br />
          deserves to be timeless.
        </h1>

        <p class="hero-description">
          Preserving your most beautiful moments through
          photography and cinematic films.
        </p>

        <a href="#contact" class="hero-cta">
          BEGIN YOUR STORY <span>↗</span>
        </a>
      </div>

      <div class="hero-bottom">
        <span>WEDDING PHOTOGRAPHY & CINEMATIC FILMS</span>
        <span>SCROLL TO EXPLORE ↓</span>
      </div>

    </section>
  `;
}

export function initHero() {
  const desktopQuery = window.matchMedia("(min-width: 769px)");

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  let timer = null;

  function startSlideshow() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }

    const activeContainer = document.querySelector(
      desktopQuery.matches
        ? ".hero-slideshow-desktop"
        : ".hero-slideshow-mobile"
    );

    if (!activeContainer) return;

    const slides = activeContainer.querySelectorAll(".hero-slide");

    slides.forEach((slide, index) => {
      slide.classList.toggle("is-active", index === 0);
    });

    if (slides.length < 2 || prefersReducedMotion.matches) return;

    let currentSlide = 0;

    timer = setInterval(() => {
      slides[currentSlide].classList.remove("is-active");

      currentSlide = (currentSlide + 1) % slides.length;

      slides[currentSlide].classList.add("is-active");
    }, 6500);
  }

  startSlideshow();

  desktopQuery.addEventListener("change", startSlideshow);
  prefersReducedMotion.addEventListener("change", startSlideshow);
}
