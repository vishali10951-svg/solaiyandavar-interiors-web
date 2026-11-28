
// ==================================
// LANGUAGE SWITCH - ENGLISH / TAMIL
// ==================================

let currentLanguage = "en";

const languageBtn = document.getElementById("languageBtn");

languageBtn.addEventListener("click", function () {

  currentLanguage = currentLanguage === "en" ? "ta" : "en";

  document.documentElement.lang = currentLanguage;

  const translatedElements = document.querySelectorAll("[data-en][data-ta]");

  translatedElements.forEach(function (element) {
    element.textContent = element.getAttribute(
      "data-" + currentLanguage
    );
  });

  languageBtn.textContent =
    currentLanguage === "en" ? "தமிழ்" : "English";

  createGallery();
});


// ==================================
// MOBILE MENU
// ==================================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
  navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("active");
  });
});


// ==================================
// GALLERY - 25 IMAGES
// ==================================

const galleryGrid = document.getElementById("galleryGrid");

const extensions = ["jpg", "jpeg", "png", "webp"];

const imagePaths = [];

for (let i = 1; i <= 25; i++) {
  imagePaths.push("image" + i);
}

function createGallery() {

  galleryGrid.innerHTML = "";

  imagePaths.forEach(function (imageName, index) {

    const card = document.createElement("div");
    card.className = "gallery-item";

    const img = document.createElement("img");

    const caption = document.createElement("p");

    caption.textContent =
      currentLanguage === "en"
        ? "Furniture Design " + (index + 1)
        : "மரச்சாமான்கள் வடிவமைப்பு " + (index + 1);

    let extensionIndex = 0;
    let folderIndex = 0;

    const folders = ["", "images/"];

    function tryNextImage() {

      if (folderIndex >= folders.length) {
        folderIndex = 0;
        extensionIndex++;
      }

      if (extensionIndex >= extensions.length) {
        card.classList.add("image-error");
        card.innerHTML =
          currentLanguage === "en"
            ? "Image " + (index + 1) + " not found"
            : "படம் " + (index + 1) + " கிடைக்கவில்லை";
        return;
      }

      img.src =
        folders[folderIndex] +
        imageName + "." +
        extensions[extensionIndex];

      folderIndex++;

    }

    img.onload = function () {
      card.classList.remove("image-error");
    };

    img.onerror = function () {
      tryNextImage();
    };

    img.alt = "Solaiyandavar Interiors Furniture " + (index + 1);

    card.appendChild(img);
    card.appendChild(caption);

    galleryGrid.appendChild(card);

    tryNextImage();

  });
}

createGallery();


// ==================================
// FOOTER YEAR
// ==================================

document.getElementById("year").textContent =
  new Date().getFullYear();
