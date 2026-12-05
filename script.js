const wineArray = document.querySelectorAll(".wine-wrapper");
const photos = document.querySelector(".photos");
const previousButton = document.querySelector(".photo-previous");
const nextButton = document.querySelector(".photo-next");
const title = document.querySelector(".product-title");
const description = document.querySelector(".wine-info");
const wineWheel = document.querySelector(".wine-wheel");
const fruitsWheel = document.querySelector(".fruits-wheel");
const wineText = document.querySelector(".wine-text");
const wheelWines = wineWheel.querySelectorAll("img");
const wheelFruits = fruitsWheel.querySelectorAll("img");

let currentwine = wineArray[0];
let deg = -45;
let wheelPosition = 0;

const winePositions = [
  "dynamic-wine-1",
  "dynamic-wine-2",
  "dynamic-wine-3",
  "dynamic-wine-4",
];
const fruitPositions = [
  "dynamic-fruits-1",
  "dynamic-fruits-2",
  "dynamic-fruits-3",
  "dynamic-fruits-4",
];

function updateWheelImages(images, activeIndex, positions) {
  images.forEach((image, imageIndex) => {
    image.classList.toggle("active", imageIndex === activeIndex);
    positions.forEach((position) => image.classList.remove(position));
    image.classList.add(positions[wheelPosition]);
  });
}

function updatePhotoButtons() {
  const maxScroll = photos.scrollWidth - photos.clientWidth;
  previousButton.disabled = photos.scrollLeft <= 1;
  nextButton.disabled = photos.scrollLeft >= maxScroll - 1;
}

function scrollPhotos(direction) {
  photos.scrollBy({
    left: direction * photos.clientWidth * 0.8,
    behavior: "smooth",
  });
}

previousButton.addEventListener("click", () => scrollPhotos(-1));
nextButton.addEventListener("click", () => scrollPhotos(1));
photos.addEventListener("scroll", updatePhotoButtons);
window.addEventListener("resize", updatePhotoButtons);
updatePhotoButtons();

const wineData = [
  {
    name: "100 Pipers Deluxe Whisky",
    backgroundColor:
      "linear-gradient(90deg, rgba(167,162,244,1) 0%, rgba(112,112,143,1) 35%, rgba(166,149,13,1) 100%, rgba(0,212,255,1) 100%)",
  },
  {
    name: "Haywards 5000 Beer",
    backgroundColor:
      "linear-gradient(90deg, rgba(2,19,45,1) 4%, rgba(120,109,181,1) 49%, rgba(230,132,132,1) 100%, rgba(0,212,255,1) 100%)",
  },
  {
    name: "Bagpiper Classic Whisky",
    backgroundColor:
      "linear-gradient(90deg, rgba(9,111,55,1) 0%, rgba(39,196,129,1) 49%, rgba(47,209,232,1) 100%, rgba(0,212,255,1) 100%)",
  },
  {
    name: "Ballantine's Finest Whisky",
    backgroundColor:
      "linear-gradient(90deg, rgba(101,18,18,1) 0%, rgba(186,44,44,1) 49%, rgba(235,134,80,1) 100%, rgba(0,212,255,1) 100%)",
  },
  {
    name: "Blenders Pride Whisky",
    backgroundColor:
      "linear-gradient(90deg, rgba(101,18,18,1) 0%, rgba(186,44,44,1) 49%, rgba(235,134,80,1) 100%)",
  },
  {
    name: "Heineken Silver Beer",
    backgroundColor:
      "linear-gradient(90deg, rgba(9,111,55,1) 0%, rgba(39,196,129,1) 49%, rgba(47,209,232,1) 100%)",
  },
  {
    name: "Honey Bee Premium Whisky",
    backgroundColor:
      "linear-gradient(90deg, rgba(167,162,244,1) 0%, rgba(112,112,143,1) 35%, rgba(166,149,13,1) 100%)",
  },
  {
    name: "Jack Daniel's Old No. 7 Whiskey",
    backgroundColor:
      "linear-gradient(90deg, rgba(101,18,18,1) 0%, rgba(186,44,44,1) 49%, rgba(235,134,80,1) 100%)",
  },
  {
    name: "Johnnie Walker Black Label Whisky",
    backgroundColor:
      "linear-gradient(90deg, rgba(2,19,45,1) 4%, rgba(120,109,181,1) 49%, rgba(230,132,132,1) 100%)",
  },
  {
    name: "Magic Moments Apple Vodka",
    backgroundColor:
      "linear-gradient(90deg, rgba(9,111,55,1) 0%, rgba(39,196,129,1) 49%, rgba(47,209,232,1) 100%)",
  },
  {
    name: "Magic Moments Pure Grain Whisky",
    backgroundColor:
      "linear-gradient(90deg, rgba(167,162,244,1) 0%, rgba(112,112,143,1) 35%, rgba(166,149,13,1) 100%)",
  },
  {
    name: "Mansion House Whisky",
    backgroundColor:
      "linear-gradient(90deg, rgba(101,18,18,1) 0%, rgba(186,44,44,1) 49%, rgba(235,134,80,1) 100%)",
  },
  {
    name: "Morpheus XO Brandy",
    backgroundColor:
      "linear-gradient(90deg, rgba(2,19,45,1) 4%, rgba(120,109,181,1) 49%, rgba(230,132,132,1) 100%)",
  },
  {
    name: "Old Monk Rum",
    backgroundColor:
      "linear-gradient(90deg, rgba(101,18,18,1) 0%, rgba(186,44,44,1) 49%, rgba(235,134,80,1) 100%)",
  },
  {
    name: "Royal Stag Whisky",
    backgroundColor:
      "linear-gradient(90deg, rgba(167,162,244,1) 0%, rgba(112,112,143,1) 35%, rgba(166,149,13,1) 100%)",
  },
  {
    name: "Smirnoff Vodka",
    backgroundColor:
      "linear-gradient(90deg, rgba(2,19,45,1) 4%, rgba(120,109,181,1) 49%, rgba(230,132,132,1) 100%)",
  },
  {
    name: "The Glenlivet 12 Whisky",
    backgroundColor:
      "linear-gradient(90deg, rgba(9,111,55,1) 0%, rgba(39,196,129,1) 49%, rgba(47,209,232,1) 100%)",
  },
  {
    name: "VAT 69 Whisky",
    backgroundColor:
      "linear-gradient(90deg, rgba(167,162,244,1) 0%, rgba(112,112,143,1) 35%, rgba(166,149,13,1) 100%)",
  },
  {
    name: "Kingfisher Beer",
    backgroundColor:
      "linear-gradient(90deg, rgba(176,18,32,1) 0%, rgba(224,42,52,1) 49%, rgba(255,200,70,1) 100%)",
  },
];

wineArray.forEach((element, index) => {
  element.addEventListener("click", () => {
    document.querySelector("main").style.background =
      wineData[index].backgroundColor;
    deg -= 90;
    wheelPosition = (wheelPosition + 1) % winePositions.length;
    wineWheel.style.transform = `rotate(${deg}deg)`;
    fruitsWheel.style.transform = `rotate(${deg}deg)`;
    updateWheelImages(wheelWines, index, winePositions);
    updateWheelImages(wheelFruits, index, fruitPositions);
    title.textContent = wineData[index].name;
    description.textContent = `${wineData[index].name} is featured in the shop catalogue. Contact the shop to confirm current availability and pricing.`;
    wineArray.forEach((product, productIndex) => {
      product.setAttribute("aria-pressed", String(productIndex === index));
    });
    currentwine.classList.remove("activePhoto");
    element.classList.add("activePhoto");
    currentwine = element;
    wineText.classList.add("fade-in");
    setTimeout(() => {
      wineText.classList.remove("fade-in");
    }, 1500);
  });
});
