
const portfolioImages = [
  "IMG_4797.JPG",
  "IMG_4815.JPG",
  "IMG_6645.JPG",
  "IMG_5805.JPG",
  "IMG_5936.JPG",
  "IMG_5935.JPG",
  "IMG_5962.JPG",
  "IMG_6001.JPG",
  "IMG_6003.JPG",
  "IMG_5955.JPG",
  "IMG_5860.JPG",
  "IMG_6527.JPG",
];

export function Portfolio() {
  return `
    <section class="portfolio" id="portfolio">

      <div class="portfolio-heading">
        <p class="portfolio-eyebrow">SELECTED MOMENTS</p>

        <div class="portfolio-heading-row">
          <h2>Stories worth keeping.</h2>
        </div>
      </div>

      <div class="portfolio-grid">
        ${portfolioImages.map((image, index) => `
          <figure class="portfolio-item portfolio-item-${index + 1}">
            <div class="portfolio-image-frame">
              <img
                src="/images/portfolio/${image}"
                alt="Wedding photograph by Sid Creation"
                loading="lazy"
                data-portfolio-index="${index}"
              />
            </div>

            <figcaption>
              <span>${String(index + 1).padStart(2, "0")}</span>
              <span>SID CREATION</span>
            </figcaption>
          </figure>
        `).join("")}
      </div>

      <div class="portfolio-bottom">
        <p>Every frame tells a story.</p>
      </div>

      <!-- Image Lightbox -->
      <div class="portfolio-lightbox" id="portfolio-lightbox" aria-hidden="true">

        <button
          class="lightbox-close"
          type="button"
          aria-label="Close image viewer"
        >&times;</button>

        <button
          class="lightbox-arrow lightbox-prev"
          type="button"
          aria-label="Previous image"
        >&#8249;</button>

        <div class="lightbox-content">
          <img class="lightbox-image" src="" alt="Wedding photograph" />
        </div>

        <button
          class="lightbox-arrow lightbox-next"
          type="button"
          aria-label="Next image"
        >&#8250;</button>

      </div>

    </section>
  `;
}

export function initPortfolioLightbox() {
  const lightbox = document.querySelector("#portfolio-lightbox");
  const portfolio = document.querySelector("#portfolio");

  if (!lightbox || !portfolio) return;

  const lightboxImage = lightbox.querySelector(".lightbox-image");
  const closeButton = lightbox.querySelector(".lightbox-close");
  const prevButton = lightbox.querySelector(".lightbox-prev");
  const nextButton = lightbox.querySelector(".lightbox-next");

  const images = [...portfolio.querySelectorAll("[data-portfolio-index]")];

  let currentIndex = 0;

  function showImage(index) {
    currentIndex = (index + images.length) % images.length;

    const selectedImage = images[currentIndex];

    lightboxImage.src = selectedImage.src;
    lightboxImage.alt = selectedImage.alt;
  }

  function openLightbox(index) {
    showImage(index);

    lightbox.classList.add("is-active");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");

    closeButton.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove("is-active");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lightbox-open");
  }

  function showNext() {
    showImage(currentIndex + 1);
  }

  function showPrevious() {
    showImage(currentIndex - 1);
  }

  images.forEach((image, index) => {
    image.addEventListener("click", () => {
      openLightbox(index);
    });
  });

  closeButton.addEventListener("click", closeLightbox);
  nextButton.addEventListener("click", showNext);
  prevButton.addEventListener("click", showPrevious);

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (!lightbox.classList.contains("is-active")) return;

    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowRight") showNext();
    if (event.key === "ArrowLeft") showPrevious();
  });
}
