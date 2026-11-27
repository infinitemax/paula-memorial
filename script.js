// header 


const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-navigation');

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';

  menuToggle.setAttribute('aria-expanded', !isOpen);
  menuToggle.setAttribute(
    'aria-label',
    isOpen ? 'Open navigation menu' : 'Close navigation menu'
  );

  navigation.classList.toggle('is-open');
});

// Close the menu after selecting a page
navigation.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navigation.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
  });
});



// MUSIC

const musicList = document.querySelector("#music-list");

function createSongElement(song) {
  const article = document.createElement("article");
  article.className = "music-item";

  const youtubeId = getYouTubeVideoId(song.url);

  article.innerHTML = `
    <div class="music-info">
      <h4>${escapeHtml(song.title)}</h4>
      <p>${escapeHtml(song.artist)}</p>
${song.note ? `<div class="music-meta">${formatText(song.note)}</div>` : ""}
    </div>

    ${youtubeId ? `
      <button class="listen youtube-listen" type="button">
        Listen
      </button>
      <div class="youtube-player" hidden>
        <iframe
          src="https://www.youtube.com/embed/${youtubeId}"
          referrerpolicy="strict-origin-when-cross-origin"
          title="${escapeHtml(song.title)}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen>
        </iframe>
      </div>
    ` : `
      <a class="listen"
         href="${escapeAttribute(song.url)}"
         target="_blank"
         rel="noopener noreferrer">Listen</a>
    `}
  `;

  if (youtubeId) {
    const button = article.querySelector(".youtube-listen");
    const player = article.querySelector(".youtube-player");

    button.addEventListener("click", () => {
      const isHidden = player.hidden;
      player.hidden = !isHidden;
      button.textContent = isHidden ? "Hide player" : "Listen";
    });
  }

  return article;
}

if (musicList) {
  musicCategories.forEach((category) => {
    const categorySongs = music.filter(
      (song) => song.category === category.id
    );

    if (categorySongs.length === 0) return;

    const categorySection = document.createElement("section");
    categorySection.className = "music-category";

    categorySection.innerHTML = `
    <h3 class="music-category-heading">
      ${escapeHtml(category.title)}
    </h3>
    ${category.description
        ? `<p class="music-category-description">
           ${escapeHtml(category.description)}
         </p>`
        : ""}
  `;

    // Categories without subcategories work as before.
    if (!category.subcategories?.length) {
      const categoryList = document.createElement("div");
      categoryList.className = "music-category-list";

      categorySongs.forEach((song) => {
        categoryList.appendChild(createSongElement(song));
      });

      categorySection.appendChild(categoryList);
    } else {
      // Render each subcategory and its songs.
      category.subcategories.forEach((subcategory) => {
        const subcategorySongs = categorySongs.filter(
          (song) => song.subcategory === subcategory.id
        );

        if (subcategorySongs.length === 0) return;

        const subcategorySection = document.createElement("div");
        subcategorySection.className = "music-subcategory";

        subcategorySection.innerHTML = `
        <h4 class="music-subcategory-heading">
          ${escapeHtml(subcategory.title)}
        </h4>
        ${subcategory.description
            ? `<p class="music-subcategory-description">
               ${escapeHtml(subcategory.description)}
             </p>`
            : ""}
      `;

        const subcategoryList = document.createElement("div");
        subcategoryList.className = "music-category-list";

        subcategorySongs.forEach((song) => {
          subcategoryList.appendChild(createSongElement(song));
        });

        subcategorySection.appendChild(subcategoryList);
        categorySection.appendChild(subcategorySection);
      });
    }

    musicList.appendChild(categorySection);
  });
}


function getYouTubeVideoId(url) {
  try {
    const parsed = new URL(url);

    if (parsed.hostname === "youtu.be") {
      return parsed.pathname.slice(1);
    }

    if (
      parsed.hostname === "youtube.com" ||
      parsed.hostname === "www.youtube.com" ||
      parsed.hostname === "m.youtube.com"
    ) {
      return parsed.searchParams.get("v");
    }

    return null;
  } catch {
    return null;
  }
}


const poemsList = document.querySelector("#poems-list");

if (poemsList) {
  poems.forEach((poem) => {
    const article = document.createElement("article");
    article.className = "poem";

    article.innerHTML = `
    <div class="poem-main">
      <h3>${escapeHtml(poem.title)}</h3>

      <div class="poem-text">
        ${formatPoem(poem.text)}
      </div>

      ${poem.author
        ? `<p class="byline">— ${escapeHtml(poem.author)}</p>`
        : ""
      }
    </div>

    ${poem.backstory
        ? `
          <div class="poem-backstory">
            <h3>Backstory</h3>
            <div class="backstory-text">
              ${formatPoem(poem.backstory)}
            </div>
          </div>
        `
        : ""
      }
  `;

    poemsList.appendChild(article);
  });
}


function formatPoem(text) {
  return escapeHtml(text)
    .split("\n\n")
    .map((stanza) => `<p>${stanza.replaceAll("\n", "<br>")}</p>`)
    .join("");
}

function formatText(text) {
  return escapeHtml(text)
    .split(/\n\s*\n/)
    .map((paragraph) => `<p>${paragraph.replaceAll("\n", "<br>")}</p>`)
    .join("");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;")
    .replaceAll("&lt;i&gt;", "<i>")
    .replaceAll("&lt;/i&gt;", "</i>")
    .replaceAll("&lt;em&gt;", "<em>")
    .replaceAll("&lt;/em&gt;", "</em>")
    .replaceAll("&lt;strong&gt;", "<strong>")
    .replaceAll("&lt;/strong&gt;", "</strong>")
    .replaceAll("&lt;u&gt;", "<u>")
    .replaceAll("&lt;/u&gt;", "</u>");
}


function escapeAttribute(value) {
  return escapeHtml(value);
}



// AUDIO

const paulaAudio = document.querySelector("#paula-audio");
const paulaAudioButton = document.querySelector("#paula-audio-button");

if (paulaAudio && paulaAudioButton) {
  paulaAudioButton.addEventListener("click", () => {
    if (paulaAudio.paused) {
      paulaAudio.play().catch((error) => {
        console.error("Audio playback failed:", error);
      });
    } else {
      paulaAudio.pause();
    }
  });

  paulaAudio.addEventListener("play", () => {
    paulaAudioButton.innerHTML =
      '<span aria-hidden="true">Ⅱ</span> Pause Paula';
  });

  paulaAudio.addEventListener("pause", () => {
    paulaAudioButton.innerHTML =
      '<span aria-hidden="true">▶</span> Hear Paula\'s voice';
  });

  paulaAudio.addEventListener("ended", () => {
    paulaAudioButton.innerHTML =
      '<span aria-hidden="true">▶</span> Hear Paula\'s voice';
  });
}





////////////// PHOTO CAROUSEL


const galleryPhotos = [
  {
    src: "photos/paula-face.jpeg",
    alt: "Paula",
    caption: "Paula"
  },
  {
    src: "photos/carousel/kitten.jpg",
    alt: "Paula enjoying a moment with family",
    caption: "With family"
  },
  {
    src: "photos/carousel/kitten-2.jpg",
    alt: "A favourite memory of Paula",
    caption: "A favourite memory"
  },
  {
    src: "photos/carousel/kitten-3.jpg",
    alt: "A favourite memory of Paula",
    caption: "A favourite memory"
  }
];

const carouselImage = document.querySelector("#carousel-image");
const carouselCaption = document.querySelector("#carousel-caption");
const carouselCounter = document.querySelector("#carousel-counter");
const carouselPrev = document.querySelector("#carousel-prev");
const carouselNext = document.querySelector("#carousel-next");

if (
  carouselImage &&
  carouselCaption &&
  carouselCounter &&
  carouselPrev &&
  carouselNext
) {
  let currentPhoto = 0;

  function showPhoto(index) {
    currentPhoto =
      (index + galleryPhotos.length) % galleryPhotos.length;

    const photo = galleryPhotos[currentPhoto];

    carouselImage.src = photo.src;
    carouselImage.alt = photo.alt;
    carouselCaption.textContent = photo.caption;
    carouselCounter.textContent =
      `${currentPhoto + 1} / ${galleryPhotos.length}`;
  }

  carouselPrev.addEventListener("click", () => {
    showPhoto(currentPhoto - 1);
  });

  carouselNext.addEventListener("click", () => {
    showPhoto(currentPhoto + 1);
  });

  showPhoto(0);
}

// Paula's poetry



const paulasPoetryList = document.querySelector("#paulas-poetry-list");

if (paulasPoetryList) {

  paulaPoemsCategories.forEach((category) => {

    // Create category section
    const section = document.createElement("div");
    section.className = "poem-category";

    section.innerHTML = `
      <div class="section-heading">
        <h2 class="poem-category-title">${escapeHtml(category.title)}</h2>
        ${category.description
        ? `<p>${escapeHtml(category.description)}</p>`
        : ""
      }
      </div>
    `;

    // Find poems belonging to this category
    const categoryPoems = paulasPoems.filter(
      (poem) => poem.category === category.id
    );

    // Render each poem
    categoryPoems.forEach((poem) => {

      const article = document.createElement("article");
      article.className = "poem";

      article.innerHTML = `
        <div class="poem-main">
          <h3>${escapeHtml(poem.title)}</h3>

          <div class="poem-text">
            ${formatPoem(poem.text)}
          </div>

          ${poem.author
          ? `<p class="byline">— ${escapeHtml(poem.author)}</p>`
          : ""
        }
        </div>

        ${poem.backstory
          ? `
            <div class="poem-backstory">
              <!-- <h3>Backstory</h3>-->
              <div class="backstory-text">
                ${formatPoem(poem.backstory)}
              </div>
            </div>
          `
          : ""
        }
      `;

      section.appendChild(article);

    });

    // Add completed category to page
    if (categoryPoems.length > 0) {
      paulasPoetryList.appendChild(section);
    }

  });

}
