
const services = [
  {
    number: "01",
    title: "Traditional Photography",
    description: "Capturing every ritual, detail and beautiful moment of your wedding."
  },
  {
    number: "02",
    title: "Candid Photography",
    description: "Preserving genuine emotions and spontaneous moments as they unfold."
  },
  {
    number: "03",
    title: "Traditional Videography",
    description: "Documenting your wedding celebrations and timeless traditions."
  },
  {
    number: "04",
    title: "Cinematic Wedding Films",
    description: "Turning your wedding story into a beautiful cinematic experience."
  },
  {
    number: "05",
    title: "Drone Photography & Videography",
    description: "Capturing breathtaking aerial perspectives of your celebrations."
  }
];

export function Services() {
  return `
    <section class="services" id="services">

      <div class="services-heading">
        <p class="services-eyebrow">WHAT WE DO</p>
        <h2>Our <span>Services.</span></h2>
        <p class="services-intro">
          Thoughtfully capturing every moment,
          from the smallest details to the biggest celebrations.
        </p>
      </div>

      <div class="services-grid">
        ${services.map(service => `
          <article class="service-card">
            <span class="service-number">${service.number}</span>

            <div class="service-info">
              <h3>${service.title}</h3>
              <p>${service.description}</p>
            </div>
          </article>
        `).join("")}
      </div>

    </section>
  `;
}
