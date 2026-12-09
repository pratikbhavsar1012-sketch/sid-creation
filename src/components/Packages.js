
const packages = [
  {
    number: "01",
    title: "Wedding Photography & Cinematic",
    description: "A complete visual experience, preserving every emotion, tradition and timeless moment of your wedding.",
    features: [
      "Traditional Photography & Videography",
      "Candid Wedding Photography",
      "Cinematic Wedding Film & Drone Coverage",
      "4 Cinematic Reels",
      "Mandav, Mehendi, Haldi & Wedding Coverage",
      "30-Page Wedding Album, Mini Book & Calendar",
      "Complete Digital Collection & 2 Pendrives"
    ]
  },
  {
    number: "02",
    title: "Engagement Package",
    description: "Capturing the joy, connection and beautiful beginning of your journey together.",
    features: [
      "Traditional Photography & Videography",
      "Candid Photography",
      "Special Cinematic Couple Shoot",
      "Cinematic Highlights Film",
      "2 Cinematic Reels",
      "Complete Digital Collection & 2 Pendrives"
    ]
  },
  {
    number: "03",
    title: "Pre-Wedding Package",
    description: "A thoughtfully crafted cinematic story that celebrates your chemistry and togetherness.",
    features: [
      "Cinematic Pre-Wedding Film",
      "Couple Portrait Photography"
    ]
  }
];

export function Packages() {
  return `
    <section class="packages" id="packages">

      <div class="packages-heading">
        <p class="packages-eyebrow">THE EXPERIENCE</p>
        <h2>Made for your <span>story.</span></h2>
        <p class="packages-intro">
          Every celebration is unique.
          Let's create an experience that feels truly yours.
        </p>
      </div>

      <div class="packages-grid">
        ${packages.map(item => `
          <article class="package-card">

            <span class="package-number">${item.number}</span>

            <h3>${item.title}</h3>

            <p class="package-description">
              ${item.description}
            </p>

            <div class="package-divider"></div>

            <ul>
              ${item.features.map(feature => `
                <li>${feature}</li>
              `).join("")}
            </ul>

            <a href="#contact" class="package-link">
              GET A CUSTOM QUOTE ↗
            </a>

          </article>
        `).join("")}
      </div>

    </section>
  `;
}
