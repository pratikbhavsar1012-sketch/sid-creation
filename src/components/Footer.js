
export function Footer() {
  const phone = "918888996754";

  const message = encodeURIComponent(
    "Hello Sid Creation, I am interested in your wedding photography services. I would like to know more about your packages."
  );

  const address =
    "Sid Creation, Bhaji Market, Pimpalner, Maharashtra 424306";

  const mapURL = "https://maps.app.goo.gl/K7q9SKZVKDKLp4Lq5";

  return `
    <footer class="site-footer">

      <div class="footer-main">

        <div class="footer-brand">
          <img
            src="/logo/sid-creation-logo-cropped.png"
            alt="Sid Creation"
            class="footer-logo"
          />

          <p>
            Preserving emotions.<br />
            Creating timeless memories.
          </p>
        </div>

        <div class="footer-navigation">
          <h3>EXPLORE</h3>
          <a href="#home">Home</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#films">Films</a>
          <a href="#about">About</a>
          <a href="#packages">Packages</a>
        </div>

        <div class="footer-connect">
          <h3>CONNECT</h3>

          <a href="tel:+918888996754">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 3h4l2 5-3 2a15 15 0 0 0 6 6l2-3 5 2v4c0 1-1 2-2 2C10 20 4 14 3 5c0-1 1-2 2-2Z"/>
            </svg>
            +91 88889 96754
          </a>

          <a
            href="https://wa.me/${phone}?text=${message}"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20l1.2-4.4A8.4 8.4 0 1 1 20 11.5Z"/>
              <path d="M8.5 8.5c.4 2.2 2.2 4 4.5 4.8"/>
            </svg>
            WhatsApp ↗
          </a>

          <a
            href="https://www.instagram.com/_sid_creation_pimpalner/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5"/>
              <circle cx="12" cy="12" r="4"/>
              <circle cx="17.5" cy="6.5" r="1"/>
            </svg>
            Instagram ↗
          </a>

          <a href="mailto:sidcreation099@gmail.com">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="2"/>
              <path d="m3 7 9 7 9-7"/>
            </svg>
            Email Us ↗
          </a>

          <a
            href="${mapURL}"
            target="_blank"
            rel="noopener noreferrer"
            class="footer-address"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/>
              <circle cx="12" cy="10" r="2.5"/>
            </svg>
            Sid Creation, Bhaji Market,<br />
            Pimpalner, Maharashtra 424306 ↗
          </a>
        </div>

      </div>

      <div class="footer-bottom">

        <span>
          © ${new Date().getFullYear()} SID CREATION.
          ALL RIGHTS RESERVED.
        </span>


        <span class="footer-credit">
          Designed & Developed by
          <strong>Pratik Bhavsar</strong>
        </span>

        <a href="#home">BACK TO TOP ↑</a>

      </div>

    </footer>
  `;
}
