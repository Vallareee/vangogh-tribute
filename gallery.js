const sourceLink = document.getElementById("gallerySource");

const artworks = [
  {
    image: "assets/images/1real.jpg",
    title: "Early Struggles (1881)",
    text: "Van Gogh’s early works reflect his struggles and darker palette.",
    source: "https://www.studocu.com/ph/document/university-of-rizal-system/arts/vincent-willem-van-gogh-was-a-dutch-post-1881/32990526"
  },
  {
    image: "assets/images/nth.jpeg",
    title: "The Netherlands (1883–1885)",
    text: "Influenced by Dutch rural life and realism.",
    source: "https://www.holland.com/global/tourism/get-inspired/current/van-gogh"
  },
  {
    image: "assets/images/1.jpg",
    title: "Paris Period (1886)",
    text: "Exposure to Impressionism brightened his palette.",
    source: "https://vangoghroute.com/france/paris/"
  },
  {
    image: "assets/images/collab.jpg",
    title: "Paris Collaborations",
    text: "Friendships with artists like Gauguin influenced his work.",
    source: "https://www.atelier-lumieres.com/en/van-gogh-dreamed-japan"
  },
  {
    image: "assets/images/sn.jpg",
    title: "The Yellow House (1888)",
    text: "Some of his most expressive and famous works were created here.",
    source: "https://en.wikipedia.org/wiki/The_Yellow_House"
  },
  {
    image: "assets/images/5.jpeg",
    title: "Sunflower Series",
    text: "A celebration of color, emotion, and form.",
    source: "https://en.wikipedia.org/wiki/Sunflowers_(Van_Gogh_series)"
  },
  {
    image: "assets/images/emtur.jpg",
    title: "Mental Health Struggles",
    text: "Emotional turmoil reflected in turbulent brushwork.",
    source: "https://www.vangoghmuseum.nl/en/art-and-stories/stories/vincents-illness-and-the-healing-power-of-art"
  },
  {
    image: "assets/images/9real.jpg",
    title: "Legacy",
    text: "His posthumous influence reshaped modern art.",
    source: "https://www.vangoghmuseum.nl/en/art-and-stories/vincents-life-1853-1890/vincents-final-months" 
  }
];


let currentIndex = 0;

const img = document.getElementById("galleryImage");
const title = document.getElementById("galleryTitle");
const text = document.getElementById("galleryText");
const dotsContainer = document.getElementById("galleryDots");

/* CREATE DOTS */
artworks.forEach((_, i) => {
  const dot = document.createElement("div");
  dot.className = "gallery__dot" + (i === 0 ? " active" : "");
  dot.onclick = () => goToSlide(i);
  dotsContainer.appendChild(dot);
});

function updateGallery() {
  img.classList.remove("active");
  sourceLink.href = artworks[currentIndex].source;

  setTimeout(() => {
    img.classList.add("active");

    img.src = artworks[currentIndex].image;
    title.textContent = artworks[currentIndex].title;
    text.textContent = artworks[currentIndex].text;
    img.style.opacity = 1;

    document.querySelectorAll(".gallery__dot").forEach((dot, i) => {
      dot.classList.toggle("active", i === currentIndex);
    });
  }, 150);
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % artworks.length;
  updateGallery();
}

function prevSlide() {
  currentIndex = (currentIndex - 1 + artworks.length) % artworks.length;
  updateGallery();
}

function goToSlide(index) {
  currentIndex = index;
  updateGallery();
}

document.addEventListener("DOMContentLoaded", () => {
  updateGallery();
})
