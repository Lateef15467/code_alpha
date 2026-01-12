// ===== SELECT ELEMENTS =====
const galleryItems = document.querySelectorAll(".gallery-item");
const lightbox = document.querySelector(".lightbox");
const lightboxImg = lightbox.querySelector("img");
const closeBtn = document.querySelector(".close-btn");
const nextBtn = document.querySelector(".next-btn");
const prevBtn = document.querySelector(".prev-btn");
const filterButtons = document.querySelectorAll("nav button");

let currentIndex = 0;
let images = [];

// ===== INITIALIZE IMAGES ARRAY =====
galleryItems.forEach((item, index) => {
  images.push(item.querySelector("img").src);

  // Open lightbox on click
  item.addEventListener("click", () => {
    currentIndex = index;
    openLightbox();
  });
});

// ===== LIGHTBOX FUNCTIONS =====
function openLightbox() {
  lightbox.style.opacity = "1";
  lightbox.style.pointerEvents = "auto";
  lightboxImg.src = images[currentIndex];
}

function closeLightbox() {
  lightbox.style.opacity = "0";
  lightbox.style.pointerEvents = "none";
}

function nextImage() {
  currentIndex = (currentIndex + 1) % images.length;
  lightboxImg.src = images[currentIndex];
}

function prevImage() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  lightboxImg.src = images[currentIndex];
}

// ===== EVENT LISTENERS =====
closeBtn.addEventListener("click", closeLightbox);
nextBtn.addEventListener("click", nextImage);
prevBtn.addEventListener("click", prevImage);

// Close on background click
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

// Keyboard support (bonus-level)
document.addEventListener("keydown", (e) => {
  if (lightbox.style.pointerEvents === "auto") {
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") nextImage();
    if (e.key === "ArrowLeft") prevImage();
  }
});

// ===== FILTER FUNCTIONALITY =====
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    galleryItems.forEach((item) => {
      const category = item.dataset.category;

      if (filter === "all" || category === filter) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  });
});
