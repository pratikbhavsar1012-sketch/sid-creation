
const films = [
  {
    number: "01",
    category: "WEDDING FILM",
    title: "A Celebration of Love",
    description: "Wedding highlights",
    thumbnail: "/images/stories/wedding-film.jpg",
    videoUrl: "https://www.youtube.com/embed/YnACLL_LiNc"
  },
  {
    number: "02",
    category: "ENGAGEMENT FILM",
    title: "The Beginning of Forever",
    description: "Engagement highlights",
    thumbnail: "/images/stories/engagement-film.jpg",
    videoUrl: "https://www.youtube.com/embed/T1lzt-KgPDE"
  },
  {
    number: "03",
    category: "PRE-WEDDING FILM",
    title: "Two Hearts, One Story",
    description: "Pre-wedding cinematic",
    thumbnail: "/images/stories/pre-wedding-film.jpg",
    videoUrl: "https://www.youtube.com/embed/5mJ2dqf0JUs"
  },
];

export function Films() {
  return `
    <section class="films" id="films">

      <div class="films-heading">
        <p class="films-eyebrow">BEYOND PHOTOGRAPHS</p>
        <h2>Stories in <em>motion.</em></h2>
        <p class="films-description">
          Every frame has a feeling. Every film tells a story.
          Relive the moments through our cinematic wedding films.
        </p>
      </div>

      <div class="films-grid">
        ${films.map((film) => `
          <article class="film-card">

            <a
              class="film-placeholder"
              href="${film.videoUrl}"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Watch ${film.category}"
              style="background-image: url('${film.thumbnail}')"
            >
              <span class="film-number">${film.number}</span>

              <span class="film-category">${film.category}</span>
            </a>

            <div class="film-info">
              <h3>${film.title}</h3>
              <p>${film.description}</p>
            </div>

          </article>
        `).join("")}
      </div>

    </section>
  `;
}
